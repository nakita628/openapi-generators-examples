import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AdrIdSchema = Schema.String.check(Schema.isPattern(/^adr_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `adr_`.',
})

export type AdrId = Schema.Schema.Type<typeof AdrIdSchema>

export const AddressFieldsUsSchema = Schema.Struct({
  address_line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'The primary number, street name, and directional information.' }),
  address_line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ).annotate({
      description: "An optional field containing any information which can't fit into line 1.",
    }),
  ),
  address_city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  address_state: Schema.String.check(Schema.isPattern(/^[a-zA-Z]{2}$/)).annotate({
    description: '2 letter state short-name code',
  }),
  address_zip: Schema.String.check(Schema.isPattern(/^\d{5}(-\d{4})?$/)).annotate({
    description: 'Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n',
  }),
})

export type AddressFieldsUs = Schema.Schema.Type<typeof AddressFieldsUsSchema>

export const ResourceDescriptionSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({
  description:
    'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
})

export type ResourceDescription = Schema.Schema.Type<typeof ResourceDescriptionSchema>

export const CompanySchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ),
).annotate({
  description:
    'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const MetadataSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const AddressEditableUsSchema = (() => {
  const M0 = AddressFieldsUsSchema
  const M1 = Schema.Union([Schema.Unknown, Schema.Unknown])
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

export type AddressEditableUs = Schema.Schema.Type<typeof AddressEditableUsSchema>

export const InlineAddressUsSchema = (() => {
  const M0 = AddressEditableUsSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['address_line1', 'address_city', 'address_state', 'address_zip'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type InlineAddressUs = Schema.Schema.Type<typeof InlineAddressUsSchema>

export const AddressFieldsIntlSchema = Schema.StructWithRest(
  Schema.Struct({
    address_line1: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The primary number, street name, and directional information.' }),
    address_line2: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ).annotate({
        description: "An optional field containing any information which can't fit into line 1.",
      }),
    ),
    address_city: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
    address_state: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
      ),
    ),
    address_zip: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({ description: 'Optional postal code.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['address_country'].every((key) => key in input)))

export type AddressFieldsIntl = Schema.Schema.Type<typeof AddressFieldsIntlSchema>

export const CountryExtendedSchema = Schema.Literals([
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
]).annotate({
  description:
    'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
})

export type CountryExtended = Schema.Schema.Type<typeof CountryExtendedSchema>

export const AddressEditableIntlSchema = (() => {
  const M0 = AddressFieldsIntlSchema
  const M1 = Schema.Union([Schema.Unknown, Schema.Unknown])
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

export type AddressEditableIntl = Schema.Schema.Type<typeof AddressEditableIntlSchema>

export const InlineAddressIntlSchema = (() => {
  const M0 = AddressEditableIntlSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['address_line1', 'address_country'].every((key) => key in input)),
  )
  const M2 = Schema.Union([Schema.Unknown, Schema.Unknown])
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
})()

export type InlineAddressIntl = Schema.Schema.Type<typeof InlineAddressIntlSchema>

export const InlineAddressSchema = Schema.Union([InlineAddressUsSchema, InlineAddressIntlSchema])

export type InlineAddress = Schema.Schema.Type<typeof InlineAddressSchema>

export const InputToSchema = Schema.Struct({
  to: Schema.optionalKey(
    Schema.Union([AdrIdSchema, InlineAddressSchema]).annotate({
      description:
        'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
    }),
  ),
})

export type InputTo = Schema.Schema.Type<typeof InputToSchema>

export const InputFromUsSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
      description:
        '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
    }),
  ),
})

export type InputFromUs = Schema.Schema.Type<typeof InputFromUsSchema>

export const PostcardSizeSchema = Schema.Literals(['4x6', '6x9', '6x11'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('4x6')))
  .annotate({
    description:
      'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
  })

export type PostcardSize = Schema.Schema.Type<typeof PostcardSizeSchema>

export const MergeVariablesSchema = Schema.NullOr(Schema.Struct({})).annotate({
  description:
    'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
})

export type MergeVariables = Schema.Schema.Type<typeof MergeVariablesSchema>

export const HtmlStringSchema = Schema.String.check(
  Schema.isPattern(/</),
  Schema.makeFilter((input) => [...input].length <= 10000, {
    expected: 'a string of at most 10000 characters',
  }),
).annotate({ description: 'An HTML string of under 10,000 characters.' })

export type HtmlString = Schema.Schema.Type<typeof HtmlStringSchema>

export const TmplIdSchema = Schema.String.check(Schema.isPattern(/^tmpl_[a-zA-Z0-9]+$/)).annotate({
  description:
    'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
})

export type TmplId = Schema.Schema.Type<typeof TmplIdSchema>

export const RemoteFileUrlSchema = Schema.String.check(
  Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/),
).annotate({
  description:
    'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
})

export type RemoteFileUrl = Schema.Schema.Type<typeof RemoteFileUrlSchema>

export const LocalFilePathSchema = Schema.String.check(
  Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/),
).annotate({ description: 'The path to a local file.' })

export type LocalFilePath = Schema.Schema.Type<typeof LocalFilePathSchema>

export const PscFrontSchema = Schema.Union([
  HtmlStringSchema,
  TmplIdSchema,
  RemoteFileUrlSchema,
  LocalFilePathSchema,
]).annotate({
  description:
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type PscFront = Schema.Schema.Type<typeof PscFrontSchema>

export const PscBackSchema = Schema.Union([
  HtmlStringSchema,
  TmplIdSchema,
  RemoteFileUrlSchema,
  LocalFilePathSchema,
]).annotate({
  description:
    'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type PscBack = Schema.Schema.Type<typeof PscBackSchema>

export const PostcardResourceParametersSchema = (() => {
  const M0 = InputToSchema
  const M1 = InputFromUsSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      size: Schema.optionalKey(PostcardSizeSchema),
      merge_variables: Schema.optionalKey(MergeVariablesSchema),
      front: PscFrontSchema,
      back: PscBackSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type PostcardResourceParameters = Schema.Schema.Type<typeof PostcardResourceParametersSchema>

export const _0Schema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The template ID to associate with the resource proof.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literal('postcard').annotate({
      description: 'The type of resource to generate a proof for.',
    }),
  ),
  resource_parameters: Schema.optionalKey(PostcardResourceParametersSchema),
})

export type _0 = Schema.Schema.Type<typeof _0Schema>

export const InputFromSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.Union([AdrIdSchema, InlineAddressSchema]).annotate({
      description:
        'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
    }),
  ),
})

export type InputFrom = Schema.Schema.Type<typeof InputFromSchema>

export const LtrFileSchema = Schema.Union([
  HtmlStringSchema,
  TmplIdSchema,
  RemoteFileUrlSchema,
  Schema.String.check(
    Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
  ),
]).annotate({
  description:
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
})

export type LtrFile = Schema.Schema.Type<typeof LtrFileSchema>

export const ColorSchema = Schema.Boolean.annotate({
  description:
    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const DoubleSidedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description:
    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
})

export type DoubleSided = Schema.Schema.Type<typeof DoubleSidedSchema>

export const AddressPlacementSchema = Schema.Literals([
  'top_first_page',
  'insert_blank_page',
  'bottom_first_page_center',
  'bottom_first_page',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('top_first_page')))
  .annotate({
    description:
      'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
  })

export type AddressPlacement = Schema.Schema.Type<typeof AddressPlacementSchema>

export const LtrSizeSchema = Schema.Literals(['us_letter', 'us_legal'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('us_letter')))
  .annotate({
    description:
      'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
  })

export type LtrSize = Schema.Schema.Type<typeof LtrSizeSchema>

export const LetterResourceParametersSchema = (() => {
  const M0 = InputToSchema
  const M1 = InputFromSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      merge_variables: Schema.optionalKey(MergeVariablesSchema),
      file: LtrFileSchema,
      color: ColorSchema.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      double_sided: Schema.optionalKey(DoubleSidedSchema),
      address_placement: Schema.optionalKey(AddressPlacementSchema),
      size: Schema.optionalKey(LtrSizeSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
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
})()

export type LetterResourceParameters = Schema.Schema.Type<typeof LetterResourceParametersSchema>

export const _1Schema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The template ID to associate with the resource proof.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literal('letter').annotate({
      description: 'The type of resource to generate a proof for.',
    }),
  ),
  resource_parameters: Schema.optionalKey(LetterResourceParametersSchema),
})

export type _1 = Schema.Schema.Type<typeof _1Schema>

export const SelfMailerSizeSchema = Schema.Literals([
  '6x18_bifold',
  '11x9_bifold',
  '12x9_bifold',
  '17.75x9_trifold',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('6x18_bifold')))
  .annotate({
    description:
      'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
  })

export type SelfMailerSize = Schema.Schema.Type<typeof SelfMailerSizeSchema>

export const SelfMailerResourceParametersSchema = (() => {
  const M0 = InputToSchema
  const M1 = InputFromUsSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      size: Schema.optionalKey(SelfMailerSizeSchema),
      merge_variables: Schema.optionalKey(MergeVariablesSchema),
      inside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
      outside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type SelfMailerResourceParameters = Schema.Schema.Type<
  typeof SelfMailerResourceParametersSchema
>

export const _2Schema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The template ID to associate with the resource proof.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.Literal('self_mailer').annotate({
      description: 'The type of resource to generate a proof for.',
    }),
  ),
  resource_parameters: Schema.optionalKey(SelfMailerResourceParametersSchema),
})

export type _2 = Schema.Schema.Type<typeof _2Schema>

export const LobCreditsBalanceSchema = Schema.Struct({
  balance: Schema.Number.annotate({
    description: "Account's current balance of Lob Credits. Can be positive, negative, or zero.",
    jsonSchemaExamples: [1000],
  }),
})

export type LobCreditsBalance = Schema.Schema.Type<typeof LobCreditsBalanceSchema>

export const DateFilterSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
})

export type DateFilter = Schema.Schema.Type<typeof DateFilterSchema>

export const FailureStatusCodeSchema = Schema.Literals([
  401, 403, 404, 413, 422, 429, 500,
]).annotate({
  description:
    'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
})

export type FailureStatusCode = Schema.Schema.Type<typeof FailureStatusCodeSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'A human-readable message with more details about the error',
      jsonSchemaExamples: [
        'Rate limit exceeded. Please wait 5 seconds and try your request again.',
      ],
    }),
    status_code: FailureStatusCodeSchema,
    code: Schema.Literals([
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
    ]).annotate({
      description:
        'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
    }),
  }),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ObjectSchema = Schema.String.annotate({ description: 'Value is resource type.' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const CountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'number of resources in a set',
})

export type Count = Schema.Schema.Type<typeof CountSchema>

export const ListSchema = Schema.Struct({
  object: Schema.optionalKey(ObjectSchema),
  next_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Url of next page of items in list.' }),
  ),
  previous_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Url of previous page of items in list.',
    }),
  ),
  count: Schema.optionalKey(CountSchema),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
    }),
  ),
}).annotate({ description: 'Multiple items returned in order' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const DateCreatedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'A timestamp in ISO 8601 format of the date the resource was created.' })

export type DateCreated = Schema.Schema.Type<typeof DateCreatedSchema>

export const DateModifiedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'A timestamp in ISO 8601 format of the date the resource was last modified.',
})

export type DateModified = Schema.Schema.Type<typeof DateModifiedSchema>

export const DeletedSchema = Schema.Boolean.annotate({
  description: 'Only returned if the resource has been successfully deleted.',
})

export type Deleted = Schema.Schema.Type<typeof DeletedSchema>

export const LobBaseSchema = Schema.Struct({
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  deleted: Schema.optionalKey(DeletedSchema),
  object: ObjectSchema,
})

export type LobBase = Schema.Schema.Type<typeof LobBaseSchema>

export const AddressUsSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
    jsonSchemaExamples: [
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

export type AddressUs = Schema.Schema.Type<typeof AddressUsSchema>

export const AddressIntlSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
    jsonSchemaExamples: [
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

export type AddressIntl = Schema.Schema.Type<typeof AddressIntlSchema>

export const AddressSchema = Schema.Union([AddressUsSchema, AddressIntlSchema])

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AddressEditableSchema = Schema.Union([
  AddressEditableUsSchema,
  AddressEditableIntlSchema,
])

export type AddressEditable = Schema.Schema.Type<typeof AddressEditableSchema>

export const AddressDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(AdrIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type AddressDeletion = Schema.Schema.Type<typeof AddressDeletionSchema>

export const BankIdNoDescriptionSchema = Schema.String.check(
  Schema.isPattern(/^bank_[a-zA-Z0-9]+$/),
)

export type BankIdNoDescription = Schema.Schema.Type<typeof BankIdNoDescriptionSchema>

export const BankIdSchema = (() => {
  const M0 = BankIdNoDescriptionSchema
  const M1 = Schema.String.annotate({ description: 'Unique identifier prefixed with `bank_`.' })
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

export type BankId = Schema.Schema.Type<typeof BankIdSchema>

export const CentsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)

export type Cents = Schema.Schema.Type<typeof CentsSchema>

export const BankAccountVerifySchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      amounts: Schema.Array(CentsSchema)
        .check(Schema.isBetweenLength(2, 2))
        .annotate({
          description:
            'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['amounts'].includes(key))),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      descriptor_code: Schema.String.check(
        Schema.isPattern(/^[Ss][Mm][A-Za-z0-9]{4}$/),
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ).annotate({
        description:
          'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['descriptor_code'].includes(key)),
    ),
  ),
])

export type BankAccountVerify = Schema.Schema.Type<typeof BankAccountVerifySchema>

export const BankAccountBaseSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  ).annotate({
    description:
      'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
  }),
  account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ),
  account_type: Schema.Literals(['company', 'individual']).annotate({
    description: 'The type of entity that holds the account.',
  }),
  signatory: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({
    description:
      'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
  }),
  check_template: Schema.optionalKey(
    Schema.Literals(['common', 'jpm']).annotate({
      description:
        'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
    }),
  ),
  fractional_routing_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
    }),
  ),
  zipcode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
})

export type BankAccountBase = Schema.Schema.Type<typeof BankAccountBaseSchema>

export const SignedLinkSchema = Schema.String.check(
  Schema.isPattern(
    /^https:\/\/lob-assets.com\/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)\/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+/,
  ),
).annotate({
  description:
    'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
})

export type SignedLink = Schema.Schema.Type<typeof SignedLinkSchema>

export const BankAccountSchema = (() => {
  const M0 = BankAccountBaseSchema
  const M1 = LobBaseSchema
  const M2 = Schema.Struct({
    id: BankIdSchema,
    signature_url: Schema.optionalKey(
      (() => {
        const M0 = Schema.NullOr(Schema.String).annotate({
          description: 'A [signed link](#section/Asset-URLs) to the signature image.',
        })
        const M1 = SignedLinkSchema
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
    ),
    bank_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
      }),
    ),
    verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
    }),
    microdeposit_type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['amounts', 'descriptor_code'])).annotate({
        description:
          'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
      }),
    ),
    object: Schema.Literal('bank_account')
      .pipe(Schema.withDecodingDefault(Effect.succeed('bank_account')))
      .annotate({ description: 'Value is resource type.' }),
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
})().annotate({
  jsonSchemaExamples: [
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

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const BankDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(BankIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type BankDeletion = Schema.Schema.Type<typeof BankDeletionSchema>

export const BgIdSchema = Schema.String.check(Schema.isPattern(/^bg_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `bg_`.',
})

export type BgId = Schema.Schema.Type<typeof BgIdSchema>

export const BgDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ description: 'Description of the billing group.' })

export type BgDescription = Schema.Schema.Type<typeof BgDescriptionSchema>

export const NameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ description: 'Name of the billing group.' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const BillingGroupBaseSchema = Schema.Struct({
  description: Schema.optionalKey(BgDescriptionSchema),
  name: Schema.optionalKey(NameSchema),
})

export type BillingGroupBase = Schema.Schema.Type<typeof BillingGroupBaseSchema>

export const BillingGroupSchema = (() => {
  const M0 = BillingGroupBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(BgIdSchema),
    date_created: Schema.optionalKey(DateCreatedSchema),
    date_modified: Schema.optionalKey(DateModifiedSchema),
    object: Schema.Literal('billing_group')
      .pipe(Schema.withDecodingDefault(Effect.succeed('billing_group')))
      .annotate({ description: 'Value is resource type.' }),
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

export type BillingGroup = Schema.Schema.Type<typeof BillingGroupSchema>

export const BillingGroupEditableSchema = (() => {
  const M0 = BillingGroupBaseSchema
  const M1 = Schema.Unknown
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

export type BillingGroupEditable = Schema.Schema.Type<typeof BillingGroupEditableSchema>

export const BookletIdSchema = Schema.String.check(Schema.isPattern(/^ord_[0-9a-f]{26}$/)).annotate(
  { description: 'Unique identifier prefixed with `ord_`.' },
)

export type BookletId = Schema.Schema.Type<typeof BookletIdSchema>

export const EvntIdSchema = Schema.String.check(Schema.isPattern(/^evnt_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `evnt_`.',
})

export type EvntId = Schema.Schema.Type<typeof EvntIdSchema>

export const TrackingEventBaseSchema = Schema.Struct({
  id: EvntIdSchema,
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A timestamp in ISO 8601 format of the date USPS registered the event.',
    }),
  ),
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  object: (() => {
    const M0 = ObjectSchema
    const M1 = Schema.Literal('tracking_event').pipe(
      Schema.withDecodingDefault(Effect.succeed('tracking_event')),
    )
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
}).annotate({
  description:
    'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
})

export type TrackingEventBase = Schema.Schema.Type<typeof TrackingEventBaseSchema>

export const TrackingEventNormalSchema = (() => {
  const M0 = TrackingEventBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('normal').annotate({
      description: 'non-Certified postcards, self mailers, letters, checks and snap packs',
    }),
    name: Schema.Literals([
      'Mailed',
      'In Transit',
      'In Local Area',
      'Processed for Delivery',
      'Delivered',
      'Re-Routed',
      'Returned to Sender',
      'International Exit',
    ]).annotate({
      description:
        'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
    }),
    details: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Will be `null` for `type=normal` events',
      }),
    ),
    location: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The zip code in which the scan event occurred. Null for `Mailed` events.\n',
      }),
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

export type TrackingEventNormal = Schema.Schema.Type<typeof TrackingEventNormalSchema>

export const SendDateSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description:
    'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
})

export type SendDate = Schema.Schema.Type<typeof SendDateSchema>

export const MailTypeSchema = Schema.Literals(['usps_first_class', 'usps_standard'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('usps_first_class')))
  .annotate({
    description:
      'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
  })

export type MailType = Schema.Schema.Type<typeof MailTypeSchema>

export const ThumbnailSchema = Schema.Struct({
  small: Schema.optionalKey(SignedLinkSchema),
  medium: Schema.optionalKey(SignedLinkSchema),
  large: Schema.optionalKey(SignedLinkSchema),
})

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const ExpectedDeliveryDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
})

export type ExpectedDeliveryDate = Schema.Schema.Type<typeof ExpectedDeliveryDateSchema>

export const GeneratedSchema = Schema.Struct({
  to: AddressSchema,
  carrier: Schema.Literal('USPS').pipe(Schema.withDecodingDefault(Effect.succeed('USPS'))),
  thumbnails: Schema.optionalKey(Schema.Array(ThumbnailSchema)),
  expected_delivery_date: Schema.optionalKey(ExpectedDeliveryDateSchema),
  date_created: Schema.optionalKey(DateCreatedSchema),
  date_modified: Schema.optionalKey(DateModifiedSchema),
  deleted: Schema.optionalKey(DeletedSchema),
})

export type Generated = Schema.Schema.Type<typeof GeneratedSchema>

export const FromSchema = Schema.Struct({ from: Schema.optionalKey(AddressSchema) })

export type From = Schema.Schema.Type<typeof FromSchema>

export const VrsnIdSchema = Schema.String.check(Schema.isPattern(/^vrsn_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `vrsn_`.',
})

export type VrsnId = Schema.Schema.Type<typeof VrsnIdSchema>

export const CampaignIdSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^(cmp|camp)_[a-zA-Z0-9]+$/)),
).annotate({
  description:
    'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
})

export type CampaignId = Schema.Schema.Type<typeof CampaignIdSchema>

export const BookletUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type BookletUseType = Schema.Schema.Type<typeof BookletUseTypeSchema>

export const BookletSizeSchema = Schema.Literal('8.375x5.375')
  .pipe(Schema.withDecodingDefault(Effect.succeed('8.375x5.375')))
  .annotate({ description: 'Specifies the size of the booklet.\n' })

export type BookletSize = Schema.Schema.Type<typeof BookletSizeSchema>

export const BookletPagesSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
})

export type BookletPages = Schema.Schema.Type<typeof BookletPagesSchema>

export const StatusSchema = Schema.Literals(['processed', 'rendered', 'failed']).annotate({
  description:
    'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const BookletSourceMaterialSchema = Schema.Literal('60# Gloss Text')
  .pipe(Schema.withDecodingDefault(Effect.succeed('60# Gloss Text')))
  .annotate({
    description:
      "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
  })

export type BookletSourceMaterial = Schema.Schema.Type<typeof BookletSourceMaterialSchema>

export const FailureReasonErrorSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Failed URL of asset' }),
  ),
  host: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'URL host' })),
  path: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'URL path' })),
  protocol: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Network protocol' }),
  ),
  remediation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Instructions on how to resolve the error',
    }),
  ),
  error_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'HTTP response status code message or service defined error',
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'HTTP response status codes if the error is asset related',
    }),
  ),
}).annotate({ description: 'Failure error details' })

export type FailureReasonError = Schema.Schema.Type<typeof FailureReasonErrorSchema>

export const FailureReasonSchema = Schema.Struct({
  remediation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instructions on how to resolve the error' }),
  ),
  failure_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason failure occurred' }),
  ),
  errors: Schema.optionalKey(Schema.NullOr(Schema.Array(FailureReasonErrorSchema))),
}).annotate({
  description: 'An object describing the reason for failure if the resource failed to render.',
})

export type FailureReason = Schema.Schema.Type<typeof FailureReasonSchema>

export const BookletGeneratedBaseSchema = (() => {
  const M0 = GeneratedSchema
  const M1 = FromSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      url: Schema.optionalKey(SignedLinkSchema),
      id: BookletIdSchema,
      template_id: Schema.optionalKey(
        (() => {
          const M0 = Schema.Unknown.annotate({
            description: 'The unique ID of the HTML template used for the booklet.',
          })
          const M1 = TmplIdSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ),
      template_version_id: Schema.optionalKey(
        (() => {
          const M0 = Schema.String.annotate({
            description:
              'The unique ID of the specific version of the HTML template used for the booklet.',
          })
          const M1 = VrsnIdSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      use_type: BookletUseTypeSchema,
      size: Schema.optionalKey(BookletSizeSchema),
      pages: Schema.optionalKey(BookletPagesSchema),
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more.',
      }),
      status: Schema.optionalKey(StatusSchema),
      source_material: Schema.optionalKey(BookletSourceMaterialSchema),
      failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
      object: Schema.Literal('booklet')
        .pipe(Schema.withDecodingDefault(Effect.succeed('booklet')))
        .annotate({ description: 'Value is resource type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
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
})()

export type BookletGeneratedBase = Schema.Schema.Type<typeof BookletGeneratedBaseSchema>

export const BookletSchema = (() => {
  const M0 = Schema.Struct({
    tracking_events: Schema.optionalKey(
      Schema.Array(TrackingEventNormalSchema).annotate({
        description: 'An array of tracking events ordered by ascending `time`.',
      }),
    ),
    description: Schema.optionalKey(ResourceDescriptionSchema),
    metadata: Schema.optionalKey(MetadataSchema),
    merge_variables: Schema.optionalKey(MergeVariablesSchema),
    send_date: Schema.optionalKey(SendDateSchema),
    mail_type: Schema.optionalKey(MailTypeSchema),
  })
  const M1 = BookletGeneratedBaseSchema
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

export type Booklet = Schema.Schema.Type<typeof BookletSchema>

export const BookletDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(BookletIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type BookletDeletion = Schema.Schema.Type<typeof BookletDeletionSchema>

export const PrintSpeedSchema = Schema.NullOr(Schema.Literal('core'))
  .pipe(Schema.withDecodingDefault(Effect.succeed('core')))
  .annotate({
    description:
      'A string designating the mail speed type:\n* `core` - 2 production business days\n',
  })

export type PrintSpeed = Schema.Schema.Type<typeof PrintSpeedSchema>

export const EditableSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  mail_type: Schema.optionalKey(MailTypeSchema),
  merge_variables: Schema.optionalKey(MergeVariablesSchema),
  send_date: Schema.optionalKey(SendDateSchema),
  print_speed: Schema.optionalKey(PrintSpeedSchema),
})

export type Editable = Schema.Schema.Type<typeof EditableSchema>

export const BookletFileSchema = Schema.Union([
  HtmlStringSchema,
  TmplIdSchema,
  RemoteFileUrlSchema,
  Schema.String.check(
    Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
  ),
]).annotate({
  description:
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
})

export type BookletFile = Schema.Schema.Type<typeof BookletFileSchema>

export const BillingGroupIdSchema = Schema.String.annotate({
  description:
    'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
})

export type BillingGroupId = Schema.Schema.Type<typeof BillingGroupIdSchema>

export const QrCodeSchema = Schema.Struct({
  position: Schema.Literal('relative').annotate({
    description:
      "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
  }),
  top: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
    }),
  ),
  right: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
    }),
  ),
  left: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
    }),
  ),
  bottom: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
    }),
  ),
  redirect_url: Schema.String.annotate({
    description:
      'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
  }),
  width: Schema.Number.annotate({
    description:
      'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
  }),
  pages: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
    }),
  ),
  logo: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
        ).annotate({
          description:
            'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
        }),
      ),
    }).annotate({
      description:
        'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
    }),
  ),
  style: Schema.optionalKey(
    Schema.Struct({
      background_color: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
          description:
            'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
        }),
      ),
      foreground_color: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
          description:
            'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
        }),
      ),
    }).annotate({ description: 'Customizes the appearance of the QR code.' }),
  ),
}).annotate({
  description: 'Customize and place a QR code on the creative at the required position.',
})

export type QrCode = Schema.Schema.Type<typeof QrCodeSchema>

export const BookletEditableSchema = (() => {
  const M0 = InputToSchema
  const M1 = InputFromSchema
  const M2 = EditableSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      file: BookletFileSchema,
      mail_type: Schema.optionalKey(MailTypeSchema),
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      qr_code: Schema.optionalKey(QrCodeSchema),
      use_type: BookletUseTypeSchema,
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
      }),
      size: BookletSizeSchema,
      pages: BookletPagesSchema,
      source_material: Schema.optionalKey(BookletSourceMaterialSchema),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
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
})()

export type BookletEditable = Schema.Schema.Type<typeof BookletEditableSchema>

export const BuckslipDescriptionSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ description: 'Description of the buckslip.' })

export type BuckslipDescription = Schema.Schema.Type<typeof BuckslipDescriptionSchema>

export const BuckslipBaseSchema = Schema.Struct({
  description: Schema.optionalKey(BuckslipDescriptionSchema),
  size: Schema.Literal('8.75x3.75')
    .pipe(Schema.withDecodingDefault(Effect.succeed('8.75x3.75')))
    .annotate({ description: 'The size of the buckslip' }),
})

export type BuckslipBase = Schema.Schema.Type<typeof BuckslipBaseSchema>

export const BuckslipIdSchema = Schema.String.check(
  Schema.isPattern(/^bck_[a-zA-Z0-9]+$/),
).annotate({ description: 'Unique identifier prefixed with `bck_`.' })

export type BuckslipId = Schema.Schema.Type<typeof BuckslipIdSchema>

export const BoIdSchema = Schema.String.check(Schema.isPattern(/^bo_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `bo_`.',
})

export type BoId = Schema.Schema.Type<typeof BoIdSchema>

export const BuckslipOrderSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(BoIdSchema),
    buckslip_id: Schema.optionalKey(BuckslipIdSchema),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'printing', 'available', 'cancelled', 'depleted']).annotate({
        description: 'The status of the buckslip order.',
      }),
    ),
    quantity_ordered: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The quantity of buckslips ordered.',
    }),
    unit_price: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The unit price for the buckslip order.',
    }),
    inventory: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The inventory of the buckslip order.',
    }),
    cancelled_reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason for cancellation.' }),
    ),
    availability_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the resource was created.',
      }),
    ),
    expected_availability_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The fixed deadline for the buckslips to be printed.' }),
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

export type BuckslipOrder = Schema.Schema.Type<typeof BuckslipOrderSchema>

export const BuckslipSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = BuckslipBaseSchema
  const M2 = Schema.Unknown
  const M3 = Schema.Struct({
    id: BuckslipIdSchema,
    auto_reorder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'True if the buckslips should be auto-reordered.',
    }),
    reorder_quantity: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The number of buckslips to be reordered.',
    }),
    threshold_amount: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The threshold amount of the buckslip' }),
    url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The signed link for the buckslip.' }),
    raw_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The raw URL of the buckslip.' }),
    front_original_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the front template.' }),
    back_original_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the back template.' }),
    thumbnails: Schema.Array(ThumbnailSchema),
    available_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The available quantity of buckslips.',
    }),
    allocated_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The allocated quantity of buckslips.',
    }),
    onhand_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The onhand quantity of buckslips.',
    }),
    pending_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The pending quantity of buckslips.',
    }),
    projected_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The sum of pending and onhand quantities of buckslips.',
    }),
    buckslip_orders: Schema.Array(BuckslipOrderSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description: 'An array of buckslip orders that are associated with the buckslip.',
      }),
    stock: Schema.Literals(['text', 'cover']),
    weight: Schema.Literal('80#'),
    finish: Schema.Literals(['gloss', 'matte']),
    status: Schema.Literals(['processed', 'rendered', 'failed']),
    object: Schema.Literal('buckslip')
      .pipe(Schema.withDecodingDefault(Effect.succeed('buckslip')))
      .annotate({ description: 'object' }),
  })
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
})()

export type Buckslip = Schema.Schema.Type<typeof BuckslipSchema>

export const BuckslipEditableSchema = (() => {
  const M0 = BuckslipBaseSchema
  const M1 = Schema.Struct({
    front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
      description: 'A PDF template for the front of the buckslip',
    }),
    back: Schema.optionalKey(
      Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
        description: 'A PDF template for the back of the buckslip',
      }),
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

export type BuckslipEditable = Schema.Schema.Type<typeof BuckslipEditableSchema>

export const BuckslipDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(BuckslipIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type BuckslipDeletion = Schema.Schema.Type<typeof BuckslipDeletionSchema>

export const BuckslipUpdatableSchema = Schema.Struct({
  description: Schema.optionalKey(BuckslipDescriptionSchema),
  auto_reorder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allows for auto reordering' }),
  ),
  reorder_quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(5000),
      Schema.isLessThanOrEqualTo(10000000),
    ).annotate({
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    }),
  ),
})

export type BuckslipUpdatable = Schema.Schema.Type<typeof BuckslipUpdatableSchema>

export const BuckslipOrderEditableSchema = Schema.Struct({
  quantity: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(5000),
    Schema.isLessThanOrEqualTo(10000000),
  ).annotate({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
})

export type BuckslipOrderEditable = Schema.Schema.Type<typeof BuckslipOrderEditableSchema>

export const RecipientSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
).annotate({ description: "The intended recipient, typically a person's or firm's name." })

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const PrimaryLineUsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description:
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
})

export type PrimaryLineUs = Schema.Schema.Type<typeof PrimaryLineUsSchema>

export const SecondaryLineSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description:
    'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
})

export type SecondaryLine = Schema.Schema.Type<typeof SecondaryLineSchema>

export const UrbanizationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description:
    'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
})

export type Urbanization = Schema.Schema.Type<typeof UrbanizationSchema>

export const CityNoDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
)

export type CityNoDescription = Schema.Schema.Type<typeof CityNoDescriptionSchema>

export const ZipCodeSchema = Schema.String.check(Schema.isPattern(/^\d{5}((-)?\d{4})?$/))

export type ZipCode = Schema.Schema.Type<typeof ZipCodeSchema>

export const MultipleComponentsSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        recipient: Schema.optionalKey(RecipientSchema),
        primary_line: PrimaryLineUsSchema,
        secondary_line: Schema.optionalKey(SecondaryLineSchema),
        urbanization: Schema.optionalKey(UrbanizationSchema),
        city: Schema.optionalKey(
          (() => {
            const M0 = CityNoDescriptionSchema
            const M1 = Schema.String.annotate({
              description:
                'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
        state: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ),
        zip_code: Schema.optionalKey(
          (() => {
            const M0 = Schema.Unknown.annotate({
              description:
                'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
            })
            const M1 = ZipCodeSchema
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      }),
    )(input),
  ),
)

export type MultipleComponents = Schema.Schema.Type<typeof MultipleComponentsSchema>

export const MultipleComponentsListSchema = Schema.Struct({
  addresses: Schema.Array(MultipleComponentsSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20),
  ),
})

export type MultipleComponentsList = Schema.Schema.Type<typeof MultipleComponentsListSchema>

export const UsVerIdSchema = Schema.String.check(
  Schema.isPattern(/^us_ver_[a-zA-Z0-9_]+$/),
).annotate({ description: 'Unique identifier prefixed with `us_ver_`.' })

export type UsVerId = Schema.Schema.Type<typeof UsVerIdSchema>

export const PrimaryNumberSchema = Schema.String.annotate({
  description:
    'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
})

export type PrimaryNumber = Schema.Schema.Type<typeof PrimaryNumberSchema>

export const StreetNameSchema = Schema.String.annotate({ description: 'The name of the street.' })

export type StreetName = Schema.Schema.Type<typeof StreetNameSchema>

export const CitySchema = (() => {
  const M0 = CityNoDescriptionSchema
  const M1 = Schema.String.annotate({ description: 'The name of the city.' })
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

export type City = Schema.Schema.Type<typeof CitySchema>

export const StateSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2, {
    expected: 'a string of at most 2 characters',
  }),
).annotate({
  description:
    'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
})

export type State = Schema.Schema.Type<typeof StateSchema>

export const ZipCodePlus4Schema = Schema.String.check(Schema.isPattern(/^\d{4}$/))

export type ZipCodePlus4 = Schema.Schema.Type<typeof ZipCodePlus4Schema>

export const ZipCodeTypeSchema = Schema.Literals([
  'standard',
  'po_box',
  'unique',
  'military',
  '',
]).annotate({
  description:
    'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
})

export type ZipCodeType = Schema.Schema.Type<typeof ZipCodeTypeSchema>

export const CountySchema = Schema.String.annotate({
  description: 'County name of the address city.',
})

export type County = Schema.Schema.Type<typeof CountySchema>

export const CountyFipsSchema = Schema.String.check(Schema.isPattern(/\d{5}/)).annotate({
  description:
    'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
})

export type CountyFips = Schema.Schema.Type<typeof CountyFipsSchema>

export const UsComponentsSchema = Schema.Struct({
  primary_number: PrimaryNumberSchema,
  street_predirection: Schema.Literals(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', '']).annotate({
    description:
      'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
  }),
  street_name: StreetNameSchema,
  street_suffix: Schema.String.annotate({
    description:
      'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
  }),
  street_postdirection: Schema.Literals(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', '']).annotate({
    description:
      'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
  }),
  secondary_designator: Schema.String.annotate({
    description:
      'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
  }),
  secondary_number: Schema.String.annotate({ description: 'Number of the apartment/unit/etc.\n' }),
  pmb_designator: Schema.String.annotate({
    description:
      'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
  }),
  pmb_number: Schema.String.annotate({
    description:
      'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
  }),
  extra_secondary_designator: Schema.String.annotate({
    description:
      'An extra (often unnecessary) secondary designator provided with the input address.\n',
  }),
  extra_secondary_number: Schema.String.annotate({
    description: 'An extra (often unnecessary) secondary number provided with the input address.\n',
  }),
  city: CitySchema,
  state: StateSchema,
  zip_code: Schema.String.check(Schema.isPattern(/^\d{5}$/)).annotate({
    description: 'The 5-digit ZIP code',
  }),
  zip_code_plus_4: (() => {
    const M0 = Schema.Unknown.annotate({ description: 'The 4-digit ZIP add-on code' })
    const M1 = ZipCodePlus4Schema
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
  zip_code_type: ZipCodeTypeSchema,
  delivery_point_barcode: Schema.String.annotate({
    description:
      'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
  }),
  address_type: Schema.Literals(['residential', 'commercial', '']).annotate({
    description:
      'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
  }),
  record_type: Schema.Literals([
    'street',
    'highrise',
    'firm',
    'po_box',
    'rural_route',
    'general_delivery',
    '',
  ]).annotate({
    description:
      'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
  }),
  default_building_address: Schema.Boolean.annotate({
    description:
      'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
  }),
  county: CountySchema,
  county_fips: CountyFipsSchema,
  carrier_route: Schema.String.annotate({
    description: 'A 4-character code assigned to a mail delivery route within a ZIP code.\n',
  }),
  carrier_route_type: Schema.Literals([
    'city_delivery',
    'rural_route',
    'highway_contract',
    'po_box',
    'general_delivery',
  ]).annotate({
    description:
      'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
  }),
  po_box_only_flag: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
  }),
  latitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    }),
  ),
}).annotate({
  description: 'A nested object containing a breakdown of each component of an address.',
})

export type UsComponents = Schema.Schema.Type<typeof UsComponentsSchema>

export const DpvFootnoteSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['AA'] })

export type DpvFootnote = Schema.Schema.Type<typeof DpvFootnoteSchema>

export const DeliverabilityAnalysisSchema = Schema.Struct({
  dpv_confirmation: Schema.Literals(['Y', 'S', 'D', 'N', '']).annotate({
    description:
      "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
    jsonSchemaExamples: ['Y'],
  }),
  dpv_cmra: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
    jsonSchemaExamples: ['N'],
  }),
  dpv_vacant: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['N'],
  }),
  dpv_active: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['Y'],
  }),
  dpv_inactive_reason: Schema.Literals(['01', '02', '03', '04', '05', '06', '']).annotate({
    description:
      "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
    jsonSchemaExamples: ['06'],
  }),
  dpv_throwback: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['N'],
  }),
  dpv_non_delivery_day_flag: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['N'],
  }),
  dpv_non_delivery_day_values: Schema.String.annotate({
    description:
      "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['YNNNNNN'],
  }),
  dpv_no_secure_location: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['N'],
  }),
  dpv_door_not_accessible: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
    jsonSchemaExamples: ['N'],
  }),
  dpv_footnotes: Schema.Array(DpvFootnoteSchema).annotate({
    description:
      'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
    jsonSchemaExamples: [['AA', 'BB']],
  }),
  ews_match: Schema.Boolean.annotate({
    description:
      'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
    jsonSchemaExamples: [false],
  }),
  lacs_indicator: Schema.Literals(['Y', 'N', '']).annotate({
    description:
      'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
    jsonSchemaExamples: [''],
  }),
  lacs_return_code: Schema.String.annotate({
    description:
      "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
    jsonSchemaExamples: [''],
  }),
  suite_return_code: Schema.Literals(['A', '00', '']).annotate({
    description:
      'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
    jsonSchemaExamples: [''],
  }),
}).annotate({
  description: 'A nested object containing a breakdown of the deliverability of an address.',
})

export type DeliverabilityAnalysis = Schema.Schema.Type<typeof DeliverabilityAnalysisSchema>

export const LobConfidenceScoreSchema = Schema.Struct({
  score: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
    }),
  level: Schema.Literals(['high', 'medium', 'low', '']).annotate({
    description:
      'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
  }),
}).annotate({
  description:
    'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
})

export type LobConfidenceScore = Schema.Schema.Type<typeof LobConfidenceScoreSchema>

export const UsVerificationSchema = Schema.Struct({
  id: Schema.optionalKey(UsVerIdSchema),
  recipient: Schema.optionalKey(RecipientSchema),
  primary_line: Schema.optionalKey(PrimaryLineUsSchema),
  secondary_line: Schema.optionalKey(SecondaryLineSchema),
  urbanization: Schema.optionalKey(UrbanizationSchema),
  last_line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  deliverability: Schema.optionalKey(
    Schema.Literals([
      'deliverable',
      'deliverable_unnecessary_unit',
      'deliverable_incorrect_unit',
      'deliverable_missing_unit',
      'undeliverable',
    ]).annotate({
      description:
        "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
    }),
  ),
  valid_address: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description:
        'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
    }),
  ),
  components: Schema.optionalKey(UsComponentsSchema),
  deliverability_analysis: Schema.optionalKey(DeliverabilityAnalysisSchema),
  lob_confidence_score: Schema.optionalKey(LobConfidenceScoreSchema),
  object: Schema.Literal('us_verification')
    .pipe(Schema.withDecodingDefault(Effect.succeed('us_verification')))
    .annotate({ description: 'Value is resource type.' }),
})

export type UsVerification = Schema.Schema.Type<typeof UsVerificationSchema>

export const UsVerificationsSchema = Schema.Struct({
  addresses: Schema.Array(Schema.Union([UsVerificationSchema, ErrorSchema])),
  errors: Schema.Boolean.annotate({
    description: 'Indicates whether any errors occurred during the verification process.',
  }),
})

export type UsVerifications = Schema.Schema.Type<typeof UsVerificationsSchema>

export const PrimaryLineSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description: 'The primary delivery line (usually the street address) of the address.\n',
})

export type PrimaryLine = Schema.Schema.Type<typeof PrimaryLineSchema>

export const IntlVerificationBaseSchema = Schema.Struct({
  recipient: Schema.optionalKey(RecipientSchema),
  primary_line: Schema.optionalKey(PrimaryLineSchema),
  secondary_line: Schema.optionalKey(SecondaryLineSchema),
})

export type IntlVerificationBase = Schema.Schema.Type<typeof IntlVerificationBaseSchema>

export const PostalCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 12, {
    expected: 'a string of at most 12 characters',
  }),
).annotate({ description: 'The postal code.' })

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const MultipleComponentsIntlSchema = (() => {
  const M0 = IntlVerificationBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(CitySchema),
      state: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the state.' })),
      postal_code: Schema.optionalKey(PostalCodeSchema),
      country: CountryExtendedSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['primary_line'].every((key) => key in input)))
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

export type MultipleComponentsIntl = Schema.Schema.Type<typeof MultipleComponentsIntlSchema>

export const IntlVerificationsPayloadSchema = Schema.Struct({
  addresses: Schema.Array(MultipleComponentsIntlSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20),
  ),
})

export type IntlVerificationsPayload = Schema.Schema.Type<typeof IntlVerificationsPayloadSchema>

export const IntlVerIdSchema = Schema.String.check(
  Schema.isPattern(/^intl_ver_[a-zA-Z0-9]+$/),
).annotate({ description: 'Unique identifier prefixed with `intl_ver_`.' })

export type IntlVerId = Schema.Schema.Type<typeof IntlVerIdSchema>

export const CountryShortSchema = Schema.String.annotate({
  description:
    'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
  jsonSchemaExamples: ['CA'],
})

export type CountryShort = Schema.Schema.Type<typeof CountryShortSchema>

export const IntlComponentsSchema = Schema.Struct({
  primary_number: Schema.optionalKey(PrimaryNumberSchema),
  street_name: Schema.optionalKey(StreetNameSchema),
  city: Schema.optionalKey(CitySchema),
  state: Schema.optionalKey(StateSchema),
  postal_code: Schema.optionalKey(PostalCodeSchema),
}).annotate({
  description: 'A nested object containing a breakdown of each component of an address.',
})

export type IntlComponents = Schema.Schema.Type<typeof IntlComponentsSchema>

export const IntlVerificationSchema = (() => {
  const M0 = IntlVerificationBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(IntlVerIdSchema),
    last_line: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
      }),
    ),
    country: Schema.optionalKey(CountryShortSchema),
    coverage: Schema.optionalKey(
      Schema.Literals([
        'SUBBUILDING',
        'HOUSENUMBER/BUILDING',
        'STREET',
        'LOCALITY',
        'SPARSE',
      ]).annotate({
        description:
          'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
      }),
    ),
    deliverability: Schema.optionalKey(
      Schema.Literals([
        'deliverable',
        'deliverable_missing_info',
        'undeliverable',
        'no_match',
      ]).annotate({
        description:
          'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
      }),
    ),
    components: Schema.optionalKey(IntlComponentsSchema),
    object: Schema.Literal('intl_verification')
      .pipe(Schema.withDecodingDefault(Effect.succeed('intl_verification')))
      .annotate({ description: 'Value is resource type.' }),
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

export type IntlVerification = Schema.Schema.Type<typeof IntlVerificationSchema>

export const IntlVerificationsSchema = Schema.Struct({
  addresses: Schema.Array(Schema.Union([IntlVerificationSchema, ErrorSchema])),
  errors: Schema.Boolean.annotate({
    description: 'Indicates whether any errors occurred during the verification process.',
  }),
})

export type IntlVerifications = Schema.Schema.Type<typeof IntlVerificationsSchema>

export const CmpScheduleTypeSchema = Schema.Literal('immediate').annotate({
  description: 'How the campaign should be scheduled. Only value available today is `immediate`.',
})

export type CmpScheduleType = Schema.Schema.Type<typeof CmpScheduleTypeSchema>

export const CmpUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type CmpUseType = Schema.Schema.Type<typeof CmpUseTypeSchema>

export const CampaignWritableSchema = Schema.Struct({
  billing_group_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^bg_[a-zA-Z0-9]+$/))).annotate({
      description: 'Unique identifier prefixed with `bg_`.',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the campaign.' }),
  description: Schema.optionalKey(ResourceDescriptionSchema),
  schedule_type: CmpScheduleTypeSchema,
  target_delivery_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    }),
  ),
  send_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
    }),
  ),
  cancel_window_campaign_minutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A window, in minutes, within which the campaign can be canceled.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  use_type: CmpUseTypeSchema,
  auto_cancel_if_ncoa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    }),
  ),
  print_speed: Schema.optionalKey(PrintSpeedSchema),
})

export type CampaignWritable = Schema.Schema.Type<typeof CampaignWritableSchema>

export const CmpIdSchema = Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `cmp_`.',
})

export type CmpId = Schema.Schema.Type<typeof CmpIdSchema>

export const ReturnedSchema = Schema.Struct({
  mail_type: Schema.optionalKey(MailTypeSchema),
  size: Schema.optionalKey(PostcardSizeSchema),
  front_original_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the `front` template.' }),
  ),
  back_original_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the `back` template.' }),
  ),
}).annotate({
  description:
    'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
})

export type Returned = Schema.Schema.Type<typeof ReturnedSchema>

export const FromAttributeSchema = Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
  description:
    'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
})

export type FromAttribute = Schema.Schema.Type<typeof FromAttributeSchema>

export const CreativeBaseSchema = Schema.Struct({
  from: Schema.optionalKey(FromAttributeSchema),
  description: Schema.optionalKey(ResourceDescriptionSchema),
  metadata: Schema.optionalKey(MetadataSchema),
})

export type CreativeBase = Schema.Schema.Type<typeof CreativeBaseSchema>

export const CardIdSchema = Schema.String.check(Schema.isPattern(/^card_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `card_`.',
})

export type CardId = Schema.Schema.Type<typeof CardIdSchema>

export const Returned2Schema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'The unique identifier of the custom envelope used.' }),
    url: Schema.String.annotate({ description: 'The url of the envelope asset used.' }),
    object: Schema.Literal('envelope').pipe(Schema.withDecodingDefault(Effect.succeed('envelope'))),
  }),
).annotate({
  description:
    'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
})

export type Returned2 = Schema.Schema.Type<typeof Returned2Schema>

export const ExtraServiceSchema = Schema.NullOr(
  Schema.Literals(['certified', 'certified_return_receipt', 'registered']),
).annotate({
  description:
    'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
})

export type ExtraService = Schema.Schema.Type<typeof ExtraServiceSchema>

export const Returned3Schema = Schema.Struct({
  address_placement: Schema.optionalKey(AddressPlacementSchema),
  buckslips: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(BuckslipIdSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ).annotate({
      description:
        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
    }),
  ),
  cards: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(CardIdSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ).annotate({
      description:
        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
    }),
  ),
  custom_envelope: Schema.optionalKey(Returned2Schema),
  color: Schema.optionalKey(ColorSchema),
  double_sided: Schema.optionalKey(DoubleSidedSchema),
  extra_service: Schema.optionalKey(ExtraServiceSchema),
  file_original_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original URL of the `file` template.' }),
  ),
  mail_type: Schema.optionalKey(MailTypeSchema),
}).annotate({
  description:
    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
})

export type Returned3 = Schema.Schema.Type<typeof Returned3Schema>

export const Returned4Schema = Schema.Struct({
  mail_type: Schema.optionalKey(MailTypeSchema),
  size: Schema.optionalKey(SelfMailerSizeSchema),
  inside_original_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the `inside` template.' }),
  ),
  outside_original_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the `outside` template.' }),
  ),
}).annotate({
  description:
    'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
})

export type Returned4 = Schema.Schema.Type<typeof Returned4Schema>

export const ReturnedResourceSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({
      resource_type: Schema.Literal('postcard').annotate({
        description: 'Mailpiece type for the creative',
      }),
      details: ReturnedSchema,
    })
    const M1 = CreativeBaseSchema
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
    const M0 = Schema.StructWithRest(
      Schema.Struct({
        resource_type: Schema.Literal('letter').annotate({
          description: 'Mailpiece type for the creative',
        }),
        details: Returned3Schema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
    const M1 = CreativeBaseSchema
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
    const M0 = Schema.Struct({
      resource_type: Schema.Literal('self_mailer').annotate({
        description: 'Mailpiece type for the creative',
      }),
      details: Returned4Schema,
    })
    const M1 = CreativeBaseSchema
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

export type ReturnedResource = Schema.Schema.Type<typeof ReturnedResourceSchema>

export const CrvIdSchema = Schema.String.check(Schema.isPattern(/^crv_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `crv_`.',
  jsonSchemaExamples: ['crv_2a3b096c409b32c'],
})

export type CrvId = Schema.Schema.Type<typeof CrvIdSchema>

export const CampaignItemSchema = (() => {
  const M0 = CampaignWritableSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: CmpIdSchema,
      is_draft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Whether or not the campaign is still a draft.',
      }),
      creatives: Schema.Array(Schema.Unknown).annotate({
        description: 'An array of creatives that have been associated with this campaign.',
      }),
      uploads: Schema.Array(Schema.Unknown)
        .check(Schema.isMinLength(0), Schema.isMaxLength(1))
        .annotate({
          description:
            'A single-element array containing the upload object that is assocated with this campaign.',
        }),
      object: Schema.Literal('campaign')
        .pipe(Schema.withDecodingDefault(Effect.succeed('campaign')))
        .annotate({ description: 'Value is resource type.' }),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      deleted: Schema.optionalKey(DeletedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['name', 'description', 'schedule_type', 'use_type', 'auto_cancel_if_ncoa'].every(
        (key) => key in input,
      ),
    ),
  )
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

export type CampaignItem = Schema.Schema.Type<typeof CampaignItemSchema>

export const CampaignListSchema = Schema.Array(CampaignItemSchema).annotate({
  description: 'Array of campaigns associated with the creative ID',
  jsonSchemaExamples: [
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

export type CampaignList = Schema.Schema.Type<typeof CampaignListSchema>

export const CreativeSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = ReturnedResourceSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Boolean.annotate({ description: 'Whether the resource has been deleted.' }),
      id: CrvIdSchema,
      template_preview_urls: Schema.Struct({}).annotate({
        description:
          "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
      }),
      template_previews: Schema.Array(Schema.Struct({})).annotate({
        description:
          'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
      }),
      campaigns: CampaignListSchema,
      object: Schema.Literal('creative')
        .pipe(Schema.withDecodingDefault(Effect.succeed('creative')))
        .annotate({ description: 'Value is resource type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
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
  )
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
})()

export type Creative = Schema.Schema.Type<typeof CreativeSchema>

export const RequiredAddressColumnMappingSchema = Schema.Struct({
  name: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the required field `name`',
    }),
  address_line1: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the required field `address_line1`',
    }),
  address_city: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the required field `address_city`',
    }),
  address_state: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the required field `address_state`',
    }),
  address_zip: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the required field `address_zip`',
    }),
}).annotate({
  description:
    'The mapping of column headers in your file to Lob-required fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
  jsonSchemaExamples: [
    {
      name: 'recipient_name',
      address_line1: 'primary_line',
      address_city: 'city',
      address_state: 'state',
      address_zip: 'zip_code',
    },
  ],
})

export type RequiredAddressColumnMapping = Schema.Schema.Type<
  typeof RequiredAddressColumnMappingSchema
>

export const OptionalAddressColumnMappingSchema = Schema.Struct({
  address_line2: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the optional field "address_line2"',
    }),
  company: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the optional field "company"',
    }),
  address_country: Schema.NullOr(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The column header from the csv file that should be mapped to the optional field "address_country"',
    }),
}).annotate({
  description:
    'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
  jsonSchemaExamples: [
    { address_line2: 'secondary_line', company: 'company', address_country: 'country,' },
  ],
})

export type OptionalAddressColumnMapping = Schema.Schema.Type<
  typeof OptionalAddressColumnMappingSchema
>

export const UploadsMetadataSchema = Schema.Struct({
  columns: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The list of column names from the csv file which you want associated with each of your mailpieces',
    }),
})
  .pipe(Schema.withDecodingDefault(Effect.succeed({ columns: [] })))
  .annotate({
    description:
      'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
    jsonSchemaExamples: [{ columns: ['recipient_name'] }],
  })

export type UploadsMetadata = Schema.Schema.Type<typeof UploadsMetadataSchema>

export const MergeVariableColumnMappingSchema = Schema.NullOr(Schema.Struct({}))
  .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
  .annotate({
    description:
      'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
    jsonSchemaExamples: [
      { name: 'recipient_name', gift_code: 'code', qr_code_redirect_url: 'redirect_url' },
    ],
  })

export type MergeVariableColumnMapping = Schema.Schema.Type<typeof MergeVariableColumnMappingSchema>

export const UploadWritableSchema = Schema.Struct({
  campaignId: (() => {
    const M0 = CmpIdSchema
    const M1 = Schema.String.annotate({
      description: 'Associated Campaign ID',
      jsonSchemaExamples: ['cmp_1933ad629bae1408'],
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
  })(),
  requiredAddressColumnMapping: Schema.optionalKey(RequiredAddressColumnMappingSchema),
  optionalAddressColumnMapping: Schema.optionalKey(OptionalAddressColumnMappingSchema),
  metadata: Schema.optionalKey(UploadsMetadataSchema),
  mergeVariableColumnMapping: Schema.optionalKey(
    MergeVariableColumnMappingSchema.annotate({ description: 'test' }),
  ),
})

export type UploadWritable = Schema.Schema.Type<typeof UploadWritableSchema>

export const UplIdSchema = Schema.String.check(Schema.isPattern(/^upl_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `upl_`.',
})

export type UplId = Schema.Schema.Type<typeof UplIdSchema>

export const UploadStateSchema = Schema.Literals([
  'Preprocessing',
  'Draft',
  'Ready for Validation',
  'Validating',
  'Scheduled',
  'Cancelled',
  'Errored',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Draft')))
  .annotate({
    description:
      'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
  })

export type UploadState = Schema.Schema.Type<typeof UploadStateSchema>

export const UploadSchema = (() => {
  const M0 = UploadWritableSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: UplIdSchema,
      accountId: Schema.String.annotate({
        description: 'Account ID that made the request',
        jsonSchemaExamples: ['fa9ea650fc7b31a89f92'],
      }),
      mode: Schema.Literals(['test', 'live']).annotate({
        description:
          'The environment in which the mailpieces were created. Today, will only be `live`.',
      }),
      failuresUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Url where your campaign mailpiece failures can be retrieved',
          jsonSchemaExamples: ['https://www.example.com'],
        }),
      ),
      originalFilename: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Filename of the upload',
          jsonSchemaExamples: ['my_audience.csv'],
        }),
      ),
      state: UploadStateSchema,
      totalMailpieces: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of recipients for the campaign',
        jsonSchemaExamples: [100],
      }),
      failedMailpieces: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of mailpieces that failed to create',
        jsonSchemaExamples: [5],
      }),
      validatedMailpieces: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of mailpieces that were successfully created',
        jsonSchemaExamples: [95],
      }),
      bytesProcessed: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of bytes processed in your CSV',
        jsonSchemaExamples: [17268],
      }),
      dateCreated: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the upload was created',
      }),
      dateModified: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the upload was last modified',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      [
        'campaignId',
        'requiredAddressColumnMapping',
        'optionalAddressColumnMapping',
        'metadata',
        'mergeVariableColumnMapping',
      ].every((key) => key in input),
    ),
  )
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

export type Upload = Schema.Schema.Type<typeof UploadSchema>

export const CampaignSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = CampaignWritableSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      id: CmpIdSchema,
      is_draft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Whether or not the campaign is still a draft.',
      }),
      creatives: Schema.Array(CreativeSchema)
        .check(Schema.isMinLength(0))
        .annotate({
          description: 'An array of creatives that have been associated with this campaign.',
        }),
      uploads: Schema.Array(UploadSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(1))
        .annotate({
          description:
            'A single-element array containing the upload object that is assocated with this campaign.',
        }),
      object: Schema.Literal('campaign')
        .pipe(Schema.withDecodingDefault(Effect.succeed('campaign')))
        .annotate({ description: 'Value is resource type.' }),
      use_type: CmpUseTypeSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      [
        'name',
        'description',
        'schedule_type',
        'auto_cancel_if_ncoa',
        'date_created',
        'date_modified',
      ].every((key) => key in input),
    ),
  )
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
})()

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignUpdatableSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(ResourceDescriptionSchema),
  schedule_type: Schema.optionalKey(CmpScheduleTypeSchema),
  target_delivery_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    }),
  ),
  send_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
    }),
  ),
  cancel_window_campaign_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A window, in minutes, within which the campaign can be canceled.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
    }),
  ),
  use_type: Schema.optionalKey(CmpUseTypeSchema),
  auto_cancel_if_ncoa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    }),
  ),
})

export type CampaignUpdatable = Schema.Schema.Type<typeof CampaignUpdatableSchema>

export const CardDescriptionSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ description: 'Description of the card.' })

export type CardDescription = Schema.Schema.Type<typeof CardDescriptionSchema>

export const CardBaseSchema = Schema.Struct({
  description: Schema.optionalKey(CardDescriptionSchema),
  size: Schema.Literals(['3.375x2.125', '2.125x3.375'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('2.125x3.375')))
    .annotate({ description: 'The size of the card' }),
})

export type CardBase = Schema.Schema.Type<typeof CardBaseSchema>

export const CardSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = CardBaseSchema
  const M2 = Schema.Unknown
  const M3 = Schema.Struct({
    id: CardIdSchema,
    url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The signed link for the card.' }),
    auto_reorder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'True if the cards should be auto-reordered.',
    }),
    reorder_quantity: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The number of cards to be reordered.',
    }),
    raw_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The raw URL of the card.' }),
    front_original_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the front template.' }),
    back_original_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2083, {
        expected: 'a string of at most 2083 characters',
      }),
    ).annotate({ description: 'The original URL of the back template.' }),
    thumbnails: Schema.Array(ThumbnailSchema),
    available_quantity: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The available quantity of cards.' }),
    pending_quantity: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The pending quantity of cards.' }),
    status: Schema.Literals(['processed', 'rendered']),
    orientation: Schema.Literals(['horizontal', 'vertical'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('horizontal')))
      .annotate({ description: 'The orientation of the card.' }),
    threshold_amount: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'The threshold amount of the card' }),
    object: Schema.Literal('card')
      .pipe(Schema.withDecodingDefault(Effect.succeed('card')))
      .annotate({ description: 'object' }),
  })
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
})()

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardEditableSchema = (() => {
  const M0 = CardBaseSchema
  const M1 = Schema.Struct({
    front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
      description: 'A PDF template for the front of the card',
    }),
    back: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema])
      .pipe(
        Schema.withDecodingDefault(
          Effect.succeed(
            'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
          ),
        ),
      )
      .annotate({ description: 'A PDF template for the back of the card' }),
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

export type CardEditable = Schema.Schema.Type<typeof CardEditableSchema>

export const CardUpdatableSchema = Schema.Struct({
  description: Schema.optionalKey(CardDescriptionSchema),
  auto_reorder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allows for auto reordering' }),
  ),
  reorder_quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(10000),
      Schema.isLessThanOrEqualTo(10000000),
    ).annotate({
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    }),
  ),
})

export type CardUpdatable = Schema.Schema.Type<typeof CardUpdatableSchema>

export const CardDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(CardIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type CardDeletion = Schema.Schema.Type<typeof CardDeletionSchema>

export const CoIdSchema = Schema.String.check(Schema.isPattern(/^co_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `co_`.',
})

export type CoId = Schema.Schema.Type<typeof CoIdSchema>

export const CardOrderSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(CoIdSchema),
    card_id: Schema.optionalKey(CardIdSchema),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'printing', 'available', 'cancelled', 'depleted']).annotate({
        description: 'The status of the card order.',
      }),
    ),
    inventory: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The inventory of the card order.',
    }),
    quantity_ordered: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The quantity of cards ordered',
    }),
    unit_price: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
      description: 'The unit price for the card order.',
    }),
    cancelled_reason: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason for cancellation.' }),
    ),
    availability_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the resource was created.',
      }),
    ),
    expected_availability_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The fixed deadline for the cards to be printed.' }),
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

export type CardOrder = Schema.Schema.Type<typeof CardOrderSchema>

export const CardOrderEditableSchema = Schema.Struct({
  quantity: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10000),
    Schema.isLessThanOrEqualTo(10000000),
  ).annotate({ description: 'The quantity of cards in the order (minimum 10,000).' }),
})

export type CardOrderEditable = Schema.Schema.Type<typeof CardOrderEditableSchema>

export const EditableNoMailtypeSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  metadata: Schema.optionalKey(MetadataSchema),
  merge_variables: Schema.optionalKey(MergeVariablesSchema),
  send_date: Schema.optionalKey(SendDateSchema),
})

export type EditableNoMailtype = Schema.Schema.Type<typeof EditableNoMailtypeSchema>

export const ChkUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type ChkUseType = Schema.Schema.Type<typeof ChkUseTypeSchema>

export const CheckBaseSchema = (() => {
  const M0 = EditableNoMailtypeSchema
  const M1 = Schema.Struct({
    mail_type: Schema.Literal('usps_first_class')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usps_first_class')))
      .annotate({ description: 'Checks must be sent `usps_first_class`' }),
    memo: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({ description: 'Text to include on the memo line of the check.' }),
    ),
    check_number: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(500000000),
      ).annotate({
        description:
          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 400, {
          expected: 'a string of at most 400 characters',
        }),
      ).annotate({
        description: 'Max of 400 characters to be included at the bottom of the check page.',
      }),
    ),
    use_type: Schema.optionalKey(ChkUseTypeSchema),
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

export type CheckBase = Schema.Schema.Type<typeof CheckBaseSchema>

export const FromUsSchema = Schema.Struct({ from: Schema.optionalKey(AddressUsSchema) })

export type FromUs = Schema.Schema.Type<typeof FromUsSchema>

export const ChkIdSchema = Schema.String.check(Schema.isPattern(/^chk_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `chk_`.',
})

export type ChkId = Schema.Schema.Type<typeof ChkIdSchema>

export const ToAddressUsChkSchema = (() => {
  const M0 = LobBaseSchema
  const M1 = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
    jsonSchemaExamples: [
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

export type ToAddressUsChk = Schema.Schema.Type<typeof ToAddressUsChkSchema>

export const CheckSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = FromUsSchema
  const M2 = Schema.Struct({
    id: ChkIdSchema,
    amount: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isLessThanOrEqualTo(999999.99),
      Schema.isMultipleOf(0.01),
    ).annotate({ description: 'The payment amount to be sent in US dollars.' }),
    bank_account: BankAccountSchema,
    check_bottom_template_id: Schema.optionalKey(
      (() => {
        const M0 = Schema.Unknown.annotate({
          description: 'The unique ID of the HTML template used for the check bottom.',
        })
        const M1 = TmplIdSchema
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
    ),
    attachment_template_id: Schema.optionalKey(
      (() => {
        const M0 = Schema.Unknown.annotate({
          description: 'The unique ID of the HTML template used for the attachment.',
        })
        const M1 = TmplIdSchema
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
    ),
    check_bottom_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = Schema.String.annotate({
          description:
            'The unique ID of the specific version of the HTML template used for the check bottom.',
        })
        const M1 = VrsnIdSchema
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
    ),
    attachment_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = Schema.String.annotate({
          description:
            'The unique ID of the specific version of the HTML template used for the attachment.',
        })
        const M1 = VrsnIdSchema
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
    ),
    url: SignedLinkSchema,
    to: ToAddressUsChkSchema,
    carrier: Schema.Literal('USPS').pipe(Schema.withDecodingDefault(Effect.succeed('USPS'))),
    thumbnails: Schema.optionalKey(Schema.Array(ThumbnailSchema)),
    expected_delivery_date: Schema.optionalKey(ExpectedDeliveryDateSchema),
    tracking_events: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TrackingEventNormalSchema)).annotate({
        description:
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
      }),
    ),
    use_type: ChkUseTypeSchema,
    status: Schema.optionalKey(StatusSchema),
    failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
    object: Schema.Literal('check')
      .pipe(Schema.withDecodingDefault(Effect.succeed('check')))
      .annotate({ description: 'Value is resource type.' }),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: Schema.optionalKey(DeletedSchema),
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
})()

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const InlineAddressUsChkSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

export type InlineAddressUsChk = Schema.Schema.Type<typeof InlineAddressUsChkSchema>

export const CheckInputToSchema = Schema.Struct({
  to: Schema.optionalKey(
    Schema.Union([AdrIdSchema, InlineAddressUsChkSchema]).annotate({
      description:
        'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
    }),
  ),
})

export type CheckInputTo = Schema.Schema.Type<typeof CheckInputToSchema>

export const CheckBottomSchema = Schema.Union([
  HtmlStringSchema,
  TmplIdSchema,
  RemoteFileUrlSchema,
  LocalFilePathSchema,
]).annotate({
  description:
    'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
})

export type CheckBottom = Schema.Schema.Type<typeof CheckBottomSchema>

export const ServiceRequestNumberSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
})

export type ServiceRequestNumber = Schema.Schema.Type<typeof ServiceRequestNumberSchema>

export const CheckEditablePropsSchema = (() => {
  const M0 = CheckBaseSchema
  const M1 = CheckInputToSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      from: Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
        description:
          'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      }),
      bank_account: (() => {
        const M0 = BankIdNoDescriptionSchema
        const M1 = Schema.String.annotate({ description: 'The id for a verified bank account.' })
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
      amount: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isLessThanOrEqualTo(999999.99),
      ).annotate({
        description:
          'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
      }),
      logo: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
          ),
          Schema.String.check(
            Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
          ),
        ]).annotate({
          description:
            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
        }),
      ),
      check_bottom: Schema.optionalKey(CheckBottomSchema),
      attachment: Schema.optionalKey(
        Schema.Union([
          HtmlStringSchema,
          TmplIdSchema,
          RemoteFileUrlSchema,
          LocalFilePathSchema,
        ]).annotate({
          description:
            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
        }),
      ),
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      use_type: ChkUseTypeSchema,
      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type CheckEditableProps = Schema.Schema.Type<typeof CheckEditablePropsSchema>

export const CheckEditableSchema = Schema.Union([
  (() => {
    const M0 = Schema.Unknown
    const M1 = CheckEditablePropsSchema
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
    const M0 = Schema.Unknown
    const M1 = CheckEditablePropsSchema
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

export type CheckEditable = Schema.Schema.Type<typeof CheckEditableSchema>

export const CheckDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(ChkIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type CheckDeletion = Schema.Schema.Type<typeof CheckDeletionSchema>

export const CrvFrontSchema = Schema.Union([TmplIdSchema, LocalFilePathSchema]).annotate({
  description:
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvFront = Schema.Schema.Type<typeof CrvFrontSchema>

export const CrvBackSchema = Schema.Union([TmplIdSchema, LocalFilePathSchema]).annotate({
  description:
    'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvBack = Schema.Schema.Type<typeof CrvBackSchema>

export const QrCodeCampaignsSchema = Schema.Struct({
  position: Schema.Literal('relative').annotate({
    description:
      "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
  }),
  top: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
    }),
  ),
  right: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
    }),
  ),
  left: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
    }),
  ),
  bottom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The url to redirect the user when a QR code is scanned. The URL can be a standard URL for all recipients in the campaign or customized per recipient. To customize for each recipient, use a mustache style template with merge variables enclosed in curly braces(for example, `https://www.example.com` or `{{name}}` or `https://www.example.com?q={{name}}`). If a merge variable is used in the URL, a mapping to that merge variable should be provided in the `mergeVariableColumnMapping` property when creating an upload. If the variable is not provided/does not exist, then the templated URL will be used. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>.\nNote: Please use unique variable names between HTML templates and Redirect URLs to avoid conflicts. For example, if you are using `{{name}}` in the HTML template, use `{{name_redirect}}` in the Redirect URL. They can still be mapped to the same column in the audience file. Failing to set or map the redirect URL when using QR codes may lead to errors in generating mail pieces.\n',
    }),
  ),
  width: Schema.String.annotate({
    description:
      'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
  }),
  pages: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
    }),
  ),
}).annotate({
  description:
    'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
})

export type QrCodeCampaigns = Schema.Schema.Type<typeof QrCodeCampaignsSchema>

export const WritableSchema = Schema.StructWithRest(
  Schema.Struct({
    mail_type: Schema.optionalKey(MailTypeSchema),
    size: Schema.optionalKey(PostcardSizeSchema),
    qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
  .annotate({
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Writable = Schema.Schema.Type<typeof WritableSchema>

export const LetterAddOnTypesSchema = Schema.Literals(['buckslips', 'cards', 'custom_envelope'])

export type LetterAddOnTypes = Schema.Schema.Type<typeof LetterAddOnTypesSchema>

export const UserProvidedSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^env_[a-zA-Z0-9]+$/)),
).annotate({
  description:
    'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
})

export type UserProvided = Schema.Schema.Type<typeof UserProvidedSchema>

export const Writable2Schema = Schema.Struct({
  address_placement: Schema.optionalKey(AddressPlacementSchema),
  add_on_types: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(LetterAddOnTypesSchema).check(Schema.isMinLength(0), Schema.isMaxLength(3)),
    ).annotate({
      description: 'An array containing the types of add-ons for the Letter Creative.',
    }),
  ),
  buckslips: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(BuckslipIdSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ).annotate({
      description:
        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
    }),
  ),
  cards: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(CardIdSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ).annotate({
      description:
        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
    }),
  ),
  color: ColorSchema,
  custom_envelope: Schema.optionalKey(UserProvidedSchema),
  double_sided: Schema.optionalKey(DoubleSidedSchema),
  extra_service: Schema.optionalKey(ExtraServiceSchema),
  mail_type: Schema.optionalKey(MailTypeSchema),
  qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
}).annotate({
  description:
    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
})

export type Writable2 = Schema.Schema.Type<typeof Writable2Schema>

export const CrvFileSchema = Schema.Union([TmplIdSchema, LocalFilePathSchema]).annotate({
  description:
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
})

export type CrvFile = Schema.Schema.Type<typeof CrvFileSchema>

export const CrvInsideSchema = Schema.Union([TmplIdSchema, LocalFilePathSchema]).annotate({
  description:
    'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvInside = Schema.Schema.Type<typeof CrvInsideSchema>

export const CrvOutsideSchema = Schema.Union([TmplIdSchema, LocalFilePathSchema]).annotate({
  description:
    'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvOutside = Schema.Schema.Type<typeof CrvOutsideSchema>

export const Writable3Schema = Schema.StructWithRest(
  Schema.Struct({
    mail_type: Schema.optionalKey(MailTypeSchema),
    size: Schema.optionalKey(SelfMailerSizeSchema),
    qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
  .annotate({
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Writable3 = Schema.Schema.Type<typeof Writable3Schema>

export const CreativeWritableSchema = Schema.Union([
  (() => {
    const M0 = Schema.Struct({
      resource_type: Schema.Literal('postcard').annotate({
        description: 'Mailpiece type for the creative',
      }),
      campaign_id: CmpIdSchema,
      front: CrvFrontSchema,
      back: CrvBackSchema,
      details: WritableSchema,
    })
    const M1 = CreativeBaseSchema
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
    const M0 = Schema.StructWithRest(
      Schema.Struct({
        resource_type: Schema.Literal('letter').annotate({
          description: 'Mailpiece type for the creative',
        }),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
    const M1 = CreativeBaseSchema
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
    const M0 = Schema.Struct({
      resource_type: Schema.Literal('self_mailer').annotate({
        description: 'Mailpiece type for the creative',
      }),
      campaign_id: CmpIdSchema,
      inside: CrvInsideSchema,
      outside: CrvOutsideSchema,
      details: Writable3Schema,
    })
    const M1 = CreativeBaseSchema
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

export type CreativeWritable = Schema.Schema.Type<typeof CreativeWritableSchema>

export const RecipientInputSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        recipient: RecipientSchema,
        primary_line: PrimaryLineUsSchema,
        secondary_line: Schema.optionalKey(SecondaryLineSchema),
        urbanization: Schema.optionalKey(UrbanizationSchema),
        city: Schema.optionalKey(
          (() => {
            const M0 = CityNoDescriptionSchema
            const M1 = Schema.String.annotate({
              description:
                'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
        state: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ),
        zip_code: Schema.optionalKey(
          (() => {
            const M0 = Schema.Unknown.annotate({
              description:
                'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
            })
            const M1 = ZipCodeSchema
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      }),
    )(input),
  ),
)

export type RecipientInput = Schema.Schema.Type<typeof RecipientInputSchema>

export const IdentityValidationCompanySchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
).annotate({ description: 'The name of the company or firm.' })

export type IdentityValidationCompany = Schema.Schema.Type<typeof IdentityValidationCompanySchema>

export const CompanyInputSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).check(
  Schema.makeFilter((input) =>
    Schema.is(
      Schema.Struct({
        company: IdentityValidationCompanySchema,
        primary_line: PrimaryLineUsSchema,
        secondary_line: Schema.optionalKey(SecondaryLineSchema),
        urbanization: Schema.optionalKey(UrbanizationSchema),
        city: Schema.optionalKey(
          (() => {
            const M0 = CityNoDescriptionSchema
            const M1 = Schema.String.annotate({
              description:
                'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
        state: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ),
        zip_code: Schema.optionalKey(
          (() => {
            const M0 = Schema.String.annotate({
              description:
                'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
            })
            const M1 = ZipCodeSchema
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      }),
    )(input),
  ),
)

export type CompanyInput = Schema.Schema.Type<typeof CompanyInputSchema>

export const IdentityValidationWritableSchema = Schema.Union([
  RecipientInputSchema,
  CompanyInputSchema,
])

export type IdentityValidationWritable = Schema.Schema.Type<typeof IdentityValidationWritableSchema>

export const IdentityValidationIdSchema = Schema.String.check(
  Schema.isPattern(/^id_validation_[a-zA-Z0-9_]+$/),
).annotate({ description: 'Unique identifier prefixed with `id_validation_`.' })

export type IdentityValidationId = Schema.Schema.Type<typeof IdentityValidationIdSchema>

export const IdentityValidationRecipientSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
).annotate({ description: 'The name of the person whose identity is being validated.' })

export type IdentityValidationRecipient = Schema.Schema.Type<
  typeof IdentityValidationRecipientSchema
>

export const RecipientValidationSchema = Schema.Struct({
  id: Schema.optionalKey(IdentityValidationIdSchema),
  recipient: Schema.optionalKey(IdentityValidationRecipientSchema),
  primary_line: Schema.optionalKey(PrimaryLineUsSchema),
  secondary_line: Schema.optionalKey(SecondaryLineSchema),
  urbanization: Schema.optionalKey(UrbanizationSchema),
  last_line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  score: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    }),
  confidence: Schema.optionalKey(
    Schema.Literals(['high', 'medium', 'low', '']).annotate({
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
    }),
  ),
  object: Schema.Literal('id_validation')
    .pipe(Schema.withDecodingDefault(Effect.succeed('id_validation')))
    .annotate({ description: 'Value is resource type.' }),
})

export type RecipientValidation = Schema.Schema.Type<typeof RecipientValidationSchema>

export const CompanyValidationSchema = Schema.Struct({
  id: Schema.optionalKey(IdentityValidationIdSchema),
  company: Schema.optionalKey(IdentityValidationCompanySchema),
  primary_line: Schema.optionalKey(PrimaryLineUsSchema),
  secondary_line: Schema.optionalKey(SecondaryLineSchema),
  urbanization: Schema.optionalKey(UrbanizationSchema),
  last_line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  score: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    }),
  confidence: Schema.optionalKey(
    Schema.Literals(['high', 'medium', 'low', '']).annotate({
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
    }),
  ),
  object: Schema.Literal('id_validation')
    .pipe(Schema.withDecodingDefault(Effect.succeed('id_validation')))
    .annotate({ description: 'Value is resource type.' }),
})

export type CompanyValidation = Schema.Schema.Type<typeof CompanyValidationSchema>

export const IdentityValidationSchema = Schema.Union([
  RecipientValidationSchema,
  CompanyValidationSchema,
])

export type IdentityValidation = Schema.Schema.Type<typeof IdentityValidationSchema>

export const CommonSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10000000),
    ).annotate({
      description:
        'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
    }),
  ),
  status: Schema.optionalKey(Schema.String),
  ride_along_url: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^https:\/\/.{5,247}$/),
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
    }),
  ),
  brand_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
    }),
  ),
  usps_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique title for the campaign. One will be auto generated if not provided.',
    }),
  ),
  lob_campaign_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/))).annotate({
      description:
        'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
    }),
  ),
})

export type Common = Schema.Schema.Type<typeof CommonSchema>

export const InfdIdSchema = Schema.String.check(Schema.isPattern(/^infd_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `infd_`.',
  jsonSchemaExamples: ['infd_23g423g4234g342'],
})

export type InfdId = Schema.Schema.Type<typeof InfdIdSchema>

export const UspsCampaignIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
  description: 'A numberical string up to 12 characters long.',
  jsonSchemaExamples: ['1200772869'],
})

export type UspsCampaignId = Schema.Schema.Type<typeof UspsCampaignIdSchema>

export const ResponseSchema = (() => {
  const M0 = CommonSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: InfdIdSchema,
      object: Schema.Literal('informed_delivery_campaign').annotate({
        description: 'Value is the resource type.',
      }),
      account_id: Schema.String.annotate({ description: 'Your Lob account id.' }),
      usps_campaign_id: UspsCampaignIdSchema,
      end_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'A timestamp in ISO 8601 format of the date the campaign ends.' }),
      start_serial: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
      }),
      end_serial: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
      }),
      ride_along_image_s3_link: Schema.String.annotate({
        description: 'A URL link to the campaigns ride along image.',
      }),
      representative_image_s3_link: Schema.NullOr(Schema.String).annotate({
        description: 'A URL link to the campaigns representative image.',
      }),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      mode: Schema.Literals(['live', 'test']).annotate({
        description:
          'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
      }),
      deleted: Schema.Boolean.annotate({ description: 'Whether the resource has been deleted.' }),
      campaign_code: Schema.String.annotate({
        description: 'The campaign code associated with the Informed Delivery campaign.',
      }),
      service_request_number: Schema.NullOr(Schema.String).annotate({
        description:
          'The USPS promotion service request number used to create this campaign (if there was one used).',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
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
  )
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

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const WritableBaseSchema = (() => {
  const M0 = CommonSchema
  const M1 = Schema.Struct({
    ride_along_image: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
      }),
    ),
    representative_image: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
      }),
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

export type WritableBase = Schema.Schema.Type<typeof WritableBaseSchema>

export const CreateSchema = (() => {
  const M0 = WritableBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literal('pending_approval').annotate({
          description:
            'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every((key) => key in input),
    ),
  )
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

export type Create = Schema.Schema.Type<typeof CreateSchema>

export const UpdateSchema = (() => {
  const M0 = WritableBaseSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literal('approved').annotate({
        description:
          'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
      }),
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

export type Update = Schema.Schema.Type<typeof UpdateSchema>

export const SingleLineAddressIntlSchema = Schema.Struct({
  address: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({ description: 'The entire address in one string (e.g., "370 Water St C1N 1C4").\n' }),
  country: CountryExtendedSchema,
})

export type SingleLineAddressIntl = Schema.Schema.Type<typeof SingleLineAddressIntlSchema>

export const IntlVerificationWritableSchema = Schema.Union([
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
])

export type IntlVerificationWritable = Schema.Schema.Type<typeof IntlVerificationWritableSchema>

export const LtrIdSchema = Schema.String.check(Schema.isPattern(/^ltr_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `ltr_`.',
})

export type LtrId = Schema.Schema.Type<typeof LtrIdSchema>

export const ReturnAddressSchema = Schema.Union([AdrIdSchema, InlineAddressSchema]).annotate({
  description:
    'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
})

export type ReturnAddress = Schema.Schema.Type<typeof ReturnAddressSchema>

export const Returned5Schema = Schema.Union([Schema.Boolean, Schema.Struct({})])

export type Returned5 = Schema.Schema.Type<typeof Returned5Schema>

export const LtrUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type LtrUseType = Schema.Schema.Type<typeof LtrUseTypeSchema>

export const LetterGeneratedBaseSchema = (() => {
  const M0 = GeneratedSchema
  const M1 = FromSchema
  const M2 = Schema.StructWithRest(
    Schema.Struct({
      url: Schema.optionalKey(SignedLinkSchema),
      id: LtrIdSchema,
      template_id: Schema.optionalKey(
        (() => {
          const M0 = Schema.Unknown.annotate({
            description: 'The unique ID of the HTML template used for the letter.',
          })
          const M1 = TmplIdSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ),
      template_version_id: Schema.optionalKey(
        (() => {
          const M0 = Schema.String.annotate({
            description:
              'The unique ID of the specific version of the HTML template used for the letter.',
          })
          const M1 = VrsnIdSchema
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      use_type: LtrUseTypeSchema,
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
      }),
      status: Schema.optionalKey(StatusSchema),
      failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
      object: Schema.Literal('letter')
        .pipe(Schema.withDecodingDefault(Effect.succeed('letter')))
        .annotate({ description: 'Value is resource type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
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
})()

export type LetterGeneratedBase = Schema.Schema.Type<typeof LetterGeneratedBaseSchema>

export const NoExtraServiceSchema = (() => {
  const M0 = Schema.Struct({
    tracking_events: Schema.optionalKey(
      Schema.Array(TrackingEventNormalSchema).annotate({
        description: 'An array of tracking events ordered by ascending `time`.',
      }),
    ),
    cards: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CardSchema)).annotate({
        description: 'An array of cards associated with a specific letter',
      }),
    ),
    buckslips: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BuckslipSchema)).annotate({
        description: 'An array of buckslip(s) associated with a specific letter',
      }),
    ),
    return_address: Schema.optionalKey(ReturnAddressSchema),
    description: Schema.optionalKey(ResourceDescriptionSchema),
    metadata: Schema.optionalKey(MetadataSchema),
    merge_variables: Schema.optionalKey(MergeVariablesSchema),
    send_date: Schema.optionalKey(SendDateSchema),
    mail_type: Schema.optionalKey(MailTypeSchema),
    color: ColorSchema,
    double_sided: Schema.optionalKey(DoubleSidedSchema),
    address_placement: Schema.optionalKey(AddressPlacementSchema),
    return_envelope: Schema.optionalKey(Returned5Schema),
    perforated_page: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      }),
    ),
    custom_envelope: Schema.optionalKey(Returned2Schema),
  })
  const M1 = LetterGeneratedBaseSchema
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

export type NoExtraService = Schema.Schema.Type<typeof NoExtraServiceSchema>

export const RegisteredSchema = (() => {
  const M0 = Schema.Struct({
    extra_service: Schema.Literal('registered').annotate({
      description:
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
    }),
    tracking_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
      }),
    ),
    tracking_events: Schema.optionalKey(
      Schema.Array(TrackingEventNormalSchema)
        .check(Schema.isMaxLength(0))
        .annotate({ description: 'Tracking events are not populated for registered letters.' }),
    ),
    return_address: Schema.optionalKey(ReturnAddressSchema),
    description: Schema.optionalKey(ResourceDescriptionSchema),
    metadata: Schema.optionalKey(MetadataSchema),
    merge_variables: Schema.optionalKey(MergeVariablesSchema),
    send_date: Schema.optionalKey(SendDateSchema),
    mail_type: Schema.optionalKey(MailTypeSchema),
    color: ColorSchema,
    double_sided: Schema.optionalKey(DoubleSidedSchema),
    address_placement: Schema.optionalKey(AddressPlacementSchema),
    return_envelope: Schema.optionalKey(Returned5Schema),
    perforated_page: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      }),
    ),
    custom_envelope: Schema.optionalKey(Returned2Schema),
  })
  const M1 = LetterGeneratedBaseSchema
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

export type Registered = Schema.Schema.Type<typeof RegisteredSchema>

export const TrackingEventDetailsSchema = Schema.Struct({
  event: Schema.Literals([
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
  ]).annotate({
    description:
      'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
  }),
  description: Schema.String.annotate({
    description: 'The description as listed in the description for event.',
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event-specific notes from USPS about the tracking event.',
    }),
  ),
  action_required: Schema.Boolean.annotate({
    description: '`true` if action is required by the end recipient, `false` otherwise.\n',
  }),
})

export type TrackingEventDetails = Schema.Schema.Type<typeof TrackingEventDetailsSchema>

export const TrackingEventCertifiedSchema = (() => {
  const M0 = TrackingEventBaseSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('certified').annotate({
      description: 'a Certified letter tracking event',
    }),
    name: Schema.Literals([
      'Mailed',
      'In Transit',
      'In Local Area',
      'Processed for Delivery',
      'Pickup Available',
      'Delivered',
      'Re-Routed',
      'Returned to Sender',
      'Issue',
    ]).annotate({
      description:
        'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
    }),
    details: Schema.optionalKey(TrackingEventDetailsSchema),
    location: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
      }),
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

export type TrackingEventCertified = Schema.Schema.Type<typeof TrackingEventCertifiedSchema>

export const CertifiedSchema = (() => {
  const M0 = Schema.Struct({
    extra_service: Schema.Literals(['certified', 'certified_return_receipt']).annotate({
      description:
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
    }),
    tracking_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
      }),
    ),
    tracking_events: Schema.Array(TrackingEventCertifiedSchema).annotate({
      description:
        'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
    }),
    return_address: Schema.optionalKey(ReturnAddressSchema),
    description: Schema.optionalKey(ResourceDescriptionSchema),
    metadata: Schema.optionalKey(MetadataSchema),
    merge_variables: Schema.optionalKey(MergeVariablesSchema),
    send_date: Schema.optionalKey(SendDateSchema),
    mail_type: Schema.optionalKey(MailTypeSchema),
    color: ColorSchema,
    double_sided: Schema.optionalKey(DoubleSidedSchema),
    address_placement: Schema.optionalKey(AddressPlacementSchema),
    return_envelope: Schema.optionalKey(Returned5Schema),
    perforated_page: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      }),
    ),
    custom_envelope: Schema.optionalKey(Returned2Schema),
  })
  const M1 = LetterGeneratedBaseSchema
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

export type Certified = Schema.Schema.Type<typeof CertifiedSchema>

export const LetterSchema = Schema.Union([
  (() => {
    const M0 = Schema.Unknown
    const M1 = NoExtraServiceSchema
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
    const M0 = Schema.Unknown
    const M1 = RegisteredSchema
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
    const M0 = Schema.Unknown
    const M1 = CertifiedSchema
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

export type Letter = Schema.Schema.Type<typeof LetterSchema>

export const LetterDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(LtrIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type LetterDeletion = Schema.Schema.Type<typeof LetterDeletionSchema>

export const UserProvided2Schema = Schema.Union([Schema.Boolean, Schema.String])
  .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
  .annotate({
    description:
      'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  })

export type UserProvided2 = Schema.Schema.Type<typeof UserProvided2Schema>

export const LetterEditableSchema = (() => {
  const M0 = InputToSchema
  const M1 = InputFromSchema
  const M2 = EditableSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      file: LtrFileSchema,
      extra_service: Schema.optionalKey(ExtraServiceSchema),
      cards: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(CardIdSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
        ).annotate({
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
        }),
      ),
      mail_type: Schema.optionalKey(MailTypeSchema),
      color: ColorSchema.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      double_sided: Schema.optionalKey(DoubleSidedSchema),
      address_placement: Schema.optionalKey(AddressPlacementSchema),
      return_envelope: Schema.optionalKey(UserProvided2Schema),
      perforated_page: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        }),
      ),
      custom_envelope: Schema.optionalKey(UserProvidedSchema),
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      qr_code: Schema.optionalKey(QrCodeSchema),
      use_type: LtrUseTypeSchema,
      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
      }),
      size: Schema.optionalKey(LtrSizeSchema),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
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
})()

export type LetterEditable = Schema.Schema.Type<typeof LetterEditableSchema>

export const PscIdSchema = Schema.String.check(Schema.isPattern(/^psc_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `psc_`.',
})

export type PscId = Schema.Schema.Type<typeof PscIdSchema>

export const PostcardBaseSchema = (() => {
  const M0 = EditableSchema
  const M1 = Schema.Struct({ size: Schema.optionalKey(PostcardSizeSchema) })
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

export type PostcardBase = Schema.Schema.Type<typeof PostcardBaseSchema>

export const PscUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type PscUseType = Schema.Schema.Type<typeof PscUseTypeSchema>

export const PostcardSchema = (() => {
  const M0 = PostcardBaseSchema
  const M1 = GeneratedSchema
  const M2 = FromUsSchema
  const M3 = Schema.Struct({
    id: PscIdSchema,
    front_template_id: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^tmpl_[a-zA-Z0-9]+$/)),
    ).annotate({
      description:
        'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
    }),
    back_template_id: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^tmpl_[a-zA-Z0-9]+$/)),
    ).annotate({
      description:
        'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
    }),
    front_template_version_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^vrsn_[a-zA-Z0-9]+$/))).annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
    ),
    back_template_version_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^vrsn_[a-zA-Z0-9]+$/))).annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
    ),
    tracking_events: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TrackingEventNormalSchema)).annotate({
        description:
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
      }),
    ),
    url: SignedLinkSchema,
    campaign_id: Schema.optionalKey(CampaignIdSchema),
    use_type: Schema.optionalKey(PscUseTypeSchema),
    fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
    }),
    status: Schema.optionalKey(StatusSchema),
    failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
    object: Schema.Literal('postcard')
      .pipe(Schema.withDecodingDefault(Effect.succeed('postcard')))
      .annotate({ description: 'Value is resource type.' }),
  })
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
})()

export type Postcard = Schema.Schema.Type<typeof PostcardSchema>

export const PostcardDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(PscIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type PostcardDeletion = Schema.Schema.Type<typeof PostcardDeletionSchema>

export const PostcardEditableSchema = (() => {
  const M0 = PostcardBaseSchema
  const M1 = InputToSchema
  const M2 = InputFromUsSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      front: PscFrontSchema,
      back: PscBackSchema,
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      qr_code: Schema.optionalKey(QrCodeSchema),
      use_type: PscUseTypeSchema,
      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
      }),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type PostcardEditable = Schema.Schema.Type<typeof PostcardEditableSchema>

export const ScansSchema = Schema.Struct({
  ip_location: Schema.optionalKey(Schema.String),
  scan_date: Schema.optionalKey(Schema.String),
})

export type Scans = Schema.Schema.Type<typeof ScansSchema>

export const QrCodeScansSchema = Schema.Struct({
  resource_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for each mail piece.' }),
  ),
  date_created: Schema.optionalKey(DateCreatedSchema),
  number_of_scans: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of times the QR Code associated with this mail piece was scanned.',
    }),
  ),
  scans: Schema.optionalKey(
    Schema.Array(ScansSchema).annotate({
      description: 'Detailed scan information associated with each mail piece.',
    }),
  ),
})

export type QrCodeScans = Schema.Schema.Type<typeof QrCodeScansSchema>

export const DomainResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for a domain.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The registered domain/hostname.' }),
  ),
  error_redirect_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to redirect customers if a short link is broken or inactive.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['configured', 'not_configured']).annotate({
      description: 'The configuration status of the domain.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the domain was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the domain was last updated.' }),
  ),
})

export type DomainResponse = Schema.Schema.Type<typeof DomainResponseSchema>

export const DomainDeleteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for a domain.' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only returned if the domain was successfully deleted.',
    }),
  ),
})

export type DomainDelete = Schema.Schema.Type<typeof DomainDeleteSchema>

export const DomainsResponseSchema = (() => {
  const M0 = ListSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(DomainResponseSchema).annotate({ description: 'List of domains.' }),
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

export type DomainsResponse = Schema.Schema.Type<typeof DomainsResponseSchema>

export const DomainSchema = Schema.String.annotate({
  description: 'The registered domain/hostname.',
})

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const ErrorRedirectLinkSchema = Schema.String.annotate({
  description: 'URL to redirect customers if a short link is broken or inactive.',
})

export type ErrorRedirectLink = Schema.Schema.Type<typeof ErrorRedirectLinkSchema>

export const DomainsSchema = Schema.Struct({
  domain: DomainSchema,
  error_redirect_link: Schema.optionalKey(ErrorRedirectLinkSchema),
})

export type Domains = Schema.Schema.Type<typeof DomainsSchema>

export const RedirectLinkSchema = Schema.String.annotate({
  description: 'The original target URL.',
})

export type RedirectLink = Schema.Schema.Type<typeof RedirectLinkSchema>

export const LinkResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier prefixed with `lnk_`.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the URL.' })),
  domain_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for the registered domain.' }),
  ),
  redirect_link: Schema.optionalKey(RedirectLinkSchema),
  short_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'The shortened URL for the associated original URL.' }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the link was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the link was last updated.' }),
  ),
})

export type LinkResponse = Schema.Schema.Type<typeof LinkResponseSchema>

export const LinkDeleteResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier for a link.' })),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only returned if the link was successfully deleted.' }),
  ),
})

export type LinkDeleteResponse = Schema.Schema.Type<typeof LinkDeleteResponseSchema>

export const LinkUpdateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the URL.' })),
  redirect_link: RedirectLinkSchema,
  metadata: Schema.optionalKey(MetadataSchema),
})

export type LinkUpdate = Schema.Schema.Type<typeof LinkUpdateSchema>

export const LinksResponseSchema = (() => {
  const M0 = ListSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(LinkResponseSchema).annotate({ description: 'List of links' }),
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

export type LinksResponse = Schema.Schema.Type<typeof LinksResponseSchema>

export const LinkSingleSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the URL.' })),
  redirect_link: RedirectLinkSchema,
  domain: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('lob.st'))).annotate({
    description: 'The registered domain to be used for the short URL.',
  }),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique path for the shortened URL, if empty a unique path will be used.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
})

export type LinkSingle = Schema.Schema.Type<typeof LinkSingleSchema>

export const ResPrfIdSchema = Schema.String.check(
  Schema.isPattern(/^res_prf_[a-zA-Z0-9]+$/),
).annotate({ description: 'Unique identifier prefixed with `res_prf_`.' })

export type ResPrfId = Schema.Schema.Type<typeof ResPrfIdSchema>

export const ResPrfResourceTypeSchema = Schema.Literals([
  'postcard',
  'letter',
  'self_mailer',
]).annotate({ description: 'The type of resource to generate a proof for.' })

export type ResPrfResourceType = Schema.Schema.Type<typeof ResPrfResourceTypeSchema>

export const ResPrfStatusSchema = Schema.Literals(['processing', 'completed', 'failed']).annotate({
  description: 'The processing status of the resource proof.',
})

export type ResPrfStatus = Schema.Schema.Type<typeof ResPrfStatusSchema>

export const IssueEntrySchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'A machine-readable error code.' }),
  message: Schema.String.annotate({ description: 'A human-readable description of the issue.' }),
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Relevant URLs for more information.' }),
  ),
})

export type IssueEntry = Schema.Schema.Type<typeof IssueEntrySchema>

export const ResourceProofBaseSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The template ID associated with the resource proof, if any.',
    }),
  ),
  resource_type: Schema.optionalKey(ResPrfResourceTypeSchema),
  status: Schema.optionalKey(ResPrfStatusSchema),
  thumbnails: Schema.optionalKey(
    Schema.Array(ThumbnailSchema).annotate({
      description: 'Thumbnail images of the resource proof.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A URL to the resource proof PDF.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(IssueEntrySchema).annotate({
      description: 'Errors encountered during processing.',
    }),
  ),
})

export type ResourceProofBase = Schema.Schema.Type<typeof ResourceProofBaseSchema>

export const ResourceProofSchema = (() => {
  const M0 = ResourceProofBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      id: ResPrfIdSchema,
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      object: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('resource_proof')),
      ).annotate({ description: 'Value is resource type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      ['resource_type', 'status', 'thumbnails', 'errors'].every((key) => key in input),
    ),
  )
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

export type ResourceProof = Schema.Schema.Type<typeof ResourceProofSchema>

export const ResourceProofUpdatableSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The template ID to associate with the resource proof.',
    }),
  ),
})

export type ResourceProofUpdatable = Schema.Schema.Type<typeof ResourceProofUpdatableSchema>

export const ResourceProofEditableSchema = Schema.Union([
  Schema.Struct({
    template_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The template ID to associate with the resource proof.',
      }),
    ),
    resource_type: Schema.optionalKey(
      Schema.Literal('postcard').annotate({
        description: 'The type of resource to generate a proof for.',
      }),
    ),
    resource_parameters: Schema.optionalKey(PostcardResourceParametersSchema),
  }),
  Schema.Struct({
    template_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The template ID to associate with the resource proof.',
      }),
    ),
    resource_type: Schema.optionalKey(
      Schema.Literal('letter').annotate({
        description: 'The type of resource to generate a proof for.',
      }),
    ),
    resource_parameters: Schema.optionalKey(LetterResourceParametersSchema),
  }),
  Schema.Struct({
    template_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The template ID to associate with the resource proof.',
      }),
    ),
    resource_type: Schema.optionalKey(
      Schema.Literal('self_mailer').annotate({
        description: 'The type of resource to generate a proof for.',
      }),
    ),
    resource_parameters: Schema.optionalKey(SelfMailerResourceParametersSchema),
  }),
])

export type ResourceProofEditable = Schema.Schema.Type<typeof ResourceProofEditableSchema>

export const SfmIdSchema = Schema.String.check(Schema.isPattern(/^sfm_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `sfm_`.',
})

export type SfmId = Schema.Schema.Type<typeof SfmIdSchema>

export const SelfMailerBaseSchema = (() => {
  const M0 = EditableSchema
  const M1 = Schema.Struct({ size: Schema.optionalKey(SelfMailerSizeSchema) })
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

export type SelfMailerBase = Schema.Schema.Type<typeof SelfMailerBaseSchema>

export const SfmUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type SfmUseType = Schema.Schema.Type<typeof SfmUseTypeSchema>

export const SelfMailerSchema = (() => {
  const M0 = SelfMailerBaseSchema
  const M1 = GeneratedSchema
  const M2 = FromUsSchema
  const M3 = Schema.Struct({
    id: SfmIdSchema,
    outside_template_id: Schema.optionalKey(
      (() => {
        const M0 = TmplIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description: 'The unique ID of the HTML template used for the outside of the self mailer.',
      }),
    ),
    inside_template_id: Schema.optionalKey(
      (() => {
        const M0 = TmplIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description: 'The unique ID of the HTML template used for the inside of the self mailer.',
      }),
    ),
    outside_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = VrsnIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
      }),
    ),
    inside_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = VrsnIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
      }),
    ),
    object: Schema.Literal('self_mailer')
      .pipe(Schema.withDecodingDefault(Effect.succeed('self_mailer')))
      .annotate({ description: 'Value is resource type.' }),
    tracking_events: Schema.optionalKey(
      Schema.Array(TrackingEventCertifiedSchema).annotate({
        description:
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
    ),
    use_type: SfmUseTypeSchema,
    url: SignedLinkSchema,
    fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
    }),
    status: Schema.optionalKey(StatusSchema),
    campaign_id: Schema.optionalKey(CampaignIdSchema),
    failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
  })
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
})()

export type SelfMailer = Schema.Schema.Type<typeof SelfMailerSchema>

export const SelfMailerDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(SfmIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type SelfMailerDeletion = Schema.Schema.Type<typeof SelfMailerDeletionSchema>

export const SelfMailerEditableSchema = (() => {
  const M0 = SelfMailerBaseSchema
  const M1 = InputToSchema
  const M2 = InputFromUsSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      inside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
      outside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      qr_code: Schema.optionalKey(QrCodeSchema),
      use_type: SfmUseTypeSchema,
      service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
      fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
      }),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type SelfMailerEditable = Schema.Schema.Type<typeof SelfMailerEditableSchema>

export const SnapPackIdSchema = Schema.String.check(
  Schema.isPattern(/^ord_[0-9a-f]{26}$/),
).annotate({ description: 'Unique identifier prefixed with `ord_`.' })

export type SnapPackId = Schema.Schema.Type<typeof SnapPackIdSchema>

export const SnapPackSizeSchema = Schema.Literal('8.5x11')
  .pipe(Schema.withDecodingDefault(Effect.succeed('8.5x11')))
  .annotate({ description: 'Specifies the size of the snap pack.' })

export type SnapPackSize = Schema.Schema.Type<typeof SnapPackSizeSchema>

export const SnapPackBaseSchema = (() => {
  const M0 = EditableSchema
  const M1 = Schema.Struct({ size: Schema.optionalKey(SnapPackSizeSchema) })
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

export type SnapPackBase = Schema.Schema.Type<typeof SnapPackBaseSchema>

export const SnapPackUseTypeSchema = Schema.NullOr(
  Schema.Literals(['marketing', 'operational']),
).annotate({
  description:
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
})

export type SnapPackUseType = Schema.Schema.Type<typeof SnapPackUseTypeSchema>

export const SnapPackSchema = (() => {
  const M0 = SnapPackBaseSchema
  const M1 = GeneratedSchema
  const M2 = FromUsSchema
  const M3 = Schema.Struct({
    id: SnapPackIdSchema,
    outside_template_id: Schema.optionalKey(
      (() => {
        const M0 = TmplIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description: 'The unique ID of the HTML template used for the outside of the snap pack.',
      }),
    ),
    inside_template_id: Schema.optionalKey(
      (() => {
        const M0 = TmplIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description: 'The unique ID of the HTML template used for the inside of the snap pack.',
      }),
    ),
    outside_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = VrsnIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
      }),
    ),
    inside_template_version_id: Schema.optionalKey(
      (() => {
        const M0 = VrsnIdSchema
        const M1 = Schema.NullOr(Schema.String)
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
      })().annotate({
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
      }),
    ),
    object: Schema.Literal('snap_pack')
      .pipe(Schema.withDecodingDefault(Effect.succeed('snap_pack')))
      .annotate({ description: 'Value is resource type.' }),
    tracking_events: Schema.optionalKey(
      Schema.Array(TrackingEventNormalSchema).annotate({
        description:
          'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
    ),
    use_type: SnapPackUseTypeSchema,
    url: SignedLinkSchema,
    fsc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
    }),
    status: Schema.optionalKey(StatusSchema),
    campaign_id: Schema.optionalKey(CampaignIdSchema),
    failure_reason: Schema.optionalKey(Schema.NullOr(FailureReasonSchema)),
    color: Schema.optionalKey(ColorSchema),
  })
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
})()

export type SnapPack = Schema.Schema.Type<typeof SnapPackSchema>

export const SnapPackDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(SnapPackIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type SnapPackDeletion = Schema.Schema.Type<typeof SnapPackDeletionSchema>

export const SnapPackEditableSchema = (() => {
  const M0 = SnapPackBaseSchema
  const M1 = InputToSchema
  const M2 = InputFromUsSchema
  const M3 = Schema.StructWithRest(
    Schema.Struct({
      inside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
      outside: Schema.Union([
        HtmlStringSchema,
        TmplIdSchema,
        RemoteFileUrlSchema,
        LocalFilePathSchema,
      ]).annotate({
        description:
          'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      }),
      billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
      use_type: SnapPackUseTypeSchema,
      color: ColorSchema.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      qr_code: Schema.optionalKey(QrCodeSchema),
      print_speed: Schema.optionalKey(PrintSpeedSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
})()

export type SnapPackEditable = Schema.Schema.Type<typeof SnapPackEditableSchema>

export const TemplateHtmlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100000, {
    expected: 'a string of at most 100000 characters',
  }),
).annotate({
  description:
    'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
})

export type TemplateHtml = Schema.Schema.Type<typeof TemplateHtmlSchema>

export const EngineSchema = Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
  .pipe(Schema.withDecodingDefault(Effect.succeed('legacy')))
  .annotate({
    description:
      "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
  })

export type Engine = Schema.Schema.Type<typeof EngineSchema>

export const TemplateRequiredVarsSchema = Schema.Array(Schema.String).annotate({
  description:
    'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
})

export type TemplateRequiredVars = Schema.Schema.Type<typeof TemplateRequiredVarsSchema>

export const TemplateVersionWritableSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  engine: Schema.optionalKey(EngineSchema),
  required_vars: Schema.optionalKey(TemplateRequiredVarsSchema),
})

export type TemplateVersionWritable = Schema.Schema.Type<typeof TemplateVersionWritableSchema>

export const TemplateVersionSchema = (() => {
  const M0 = TemplateVersionWritableSchema
  const M1 = LobBaseSchema
  const M2 = Schema.Struct({
    id: VrsnIdSchema,
    suggest_json_editor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Used by frontend, true if the template uses advanced features.\n',
      }),
    ),
    merge_variables: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
      }),
    ),
    object: Schema.Literal('version')
      .pipe(Schema.withDecodingDefault(Effect.succeed('version')))
      .annotate({ description: 'Value is resource type.' }),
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
})()

export type TemplateVersion = Schema.Schema.Type<typeof TemplateVersionSchema>

export const TemplateVersionUpdatableSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  engine: Schema.optionalKey(EngineSchema),
  required_vars: Schema.optionalKey(TemplateRequiredVarsSchema),
})

export type TemplateVersionUpdatable = Schema.Schema.Type<typeof TemplateVersionUpdatableSchema>

export const TemplateVersionDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(VrsnIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type TemplateVersionDeletion = Schema.Schema.Type<typeof TemplateVersionDeletionSchema>

export const TemplateSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  id: TmplIdSchema,
  versions: Schema.Array(TemplateVersionSchema).annotate({
    description:
      'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
  }),
  published_version: (() => {
    const M0 = Schema.Unknown.annotate({
      description:
        "The template's currently published version. This version will be used in any Print & Mail API requests that reference the specified template.",
    })
    const M1 = TemplateVersionSchema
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
  object: Schema.Literal('template')
    .pipe(Schema.withDecodingDefault(Effect.succeed('template')))
    .annotate({ description: 'Value is resource type.' }),
  metadata: Schema.optionalKey(MetadataSchema),
  date_created: Schema.optionalKey(DateCreatedSchema),
  date_modified: Schema.optionalKey(DateModifiedSchema),
  deleted: Schema.optionalKey(DeletedSchema),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  published_version: Schema.optionalKey(
    (() => {
      const M0 = Schema.String.annotate({
        description:
          "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
      })
      const M1 = VrsnIdSchema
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
  ),
})

export type TemplateUpdate = Schema.Schema.Type<typeof TemplateUpdateSchema>

export const TemplateDeletionSchema = Schema.Struct({
  id: Schema.optionalKey(TmplIdSchema),
  deleted: Schema.optionalKey(DeletedSchema),
}).annotate({
  description:
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
})

export type TemplateDeletion = Schema.Schema.Type<typeof TemplateDeletionSchema>

export const TemplateWritableSchema = Schema.Struct({
  description: Schema.optionalKey(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  metadata: Schema.optionalKey(MetadataSchema),
  engine: Schema.optionalKey(EngineSchema),
  required_vars: Schema.optionalKey(TemplateRequiredVarsSchema),
})

export type TemplateWritable = Schema.Schema.Type<typeof TemplateWritableSchema>

export const UploadUpdatableSchema = Schema.Struct({
  originalFilename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Original filename provided when the upload is created.',
    }),
  ),
  requiredAddressColumnMapping: Schema.optionalKey(RequiredAddressColumnMappingSchema),
  optionalAddressColumnMapping: Schema.optionalKey(OptionalAddressColumnMappingSchema),
  metadata: Schema.optionalKey(UploadsMetadataSchema),
  mergeVariableColumnMapping: Schema.optionalKey(MergeVariableColumnMappingSchema),
})

export type UploadUpdatable = Schema.Schema.Type<typeof UploadUpdatableSchema>

export const UploadFileSchema = Schema.Struct({
  message: Schema.Literal('File uploaded successfully').pipe(
    Schema.withDecodingDefault(Effect.succeed('File uploaded successfully')),
  ),
  filename: Schema.String,
})

export type UploadFile = Schema.Schema.Type<typeof UploadFileSchema>

export const UploadCreateExportSchema = Schema.Struct({
  message: Schema.Literal('Export is processing').pipe(
    Schema.withDecodingDefault(Effect.succeed('Export is processing')),
  ),
  exportId: Schema.String.annotate({ jsonSchemaExamples: ['ex_2dafd758ed3da9c43'] }),
})

export type UploadCreateExport = Schema.Schema.Type<typeof UploadCreateExportSchema>

export const ExIdSchema = Schema.String.check(Schema.isPattern(/^ex_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `ex_`.',
})

export type ExId = Schema.Schema.Type<typeof ExIdSchema>

export const UsAutocompletionsWritableSchema = Schema.Struct({
  address_prefix: Schema.String.annotate({
    description: 'Only accepts numbers and street names in an alphanumeric format.\n',
  }),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    }),
  ),
  zip_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
    }),
  ),
  geo_ip_sort: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
    }),
  ),
})

export type UsAutocompletionsWritable = Schema.Schema.Type<typeof UsAutocompletionsWritableSchema>

export const UsAutoIdSchema = Schema.String.check(
  Schema.isPattern(/^us_auto_[a-zA-Z0-9]+$/),
).annotate({ description: 'Unique identifier prefixed with `us_auto_`.' })

export type UsAutoId = Schema.Schema.Type<typeof UsAutoIdSchema>

export const SuggestionsSchema = Schema.Struct({
  primary_line: Schema.String.annotate({
    description:
      'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  }),
  city: CitySchema,
  state: StateSchema,
  zip_code: (() => {
    const M0 = Schema.Unknown.annotate({
      description:
        'Must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).\n',
    })
    const M1 = ZipCodeSchema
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
  object: Schema.Literal('us_autocompletion')
    .pipe(Schema.withDecodingDefault(Effect.succeed('us_autocompletion')))
    .annotate({ description: 'Value is resource type.' }),
})

export type Suggestions = Schema.Schema.Type<typeof SuggestionsSchema>

export const UsAutocompletionsSchema = Schema.Struct({
  id: Schema.optionalKey(UsAutoIdSchema),
  suggestions: Schema.optionalKey(
    Schema.Array(SuggestionsSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10))
      .annotate({ description: 'An array of objects representing suggested addresses.\n' }),
  ),
  object: Schema.Literal('us_autocompletion')
    .pipe(Schema.withDecodingDefault(Effect.succeed('us_autocompletion')))
    .annotate({ description: 'Value is resource type.' }),
})

export type UsAutocompletions = Schema.Schema.Type<typeof UsAutocompletionsSchema>

export const LocationSchema = Schema.Struct({
  latitude: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-90),
      Schema.isLessThanOrEqualTo(90),
    ),
  ).annotate({
    description:
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
  }),
  longitude: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-180),
      Schema.isLessThanOrEqualTo(180),
    ),
  ).annotate({
    description:
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
  }),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ReverseGeocodeIdSchema = Schema.String.check(
  Schema.isPattern(/^us_reverse_geocode_[a-zA-Z0-9_]+$/),
).annotate({ description: 'Unique identifier prefixed with `us_reverse_geocode_`.' })

export type ReverseGeocodeId = Schema.Schema.Type<typeof ReverseGeocodeIdSchema>

export const ComponentsSchema = Schema.Struct({
  zip_code: Schema.String.check(Schema.isPattern(/^\d{5}$/)).annotate({
    description: 'The 5-digit ZIP code',
  }),
  zip_code_plus_4: (() => {
    const M0 = Schema.Unknown.annotate({ description: 'A 4-digit ZIP add-on code' })
    const M1 = ZipCodePlus4Schema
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
}).annotate({
  description:
    'A nested object containing a breakdown of each component of a reverse geocoded response.',
})

export type Components = Schema.Schema.Type<typeof ComponentsSchema>

export const LocationAnalysisSchema = Schema.Struct({
  latitude: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-90),
      Schema.isLessThanOrEqualTo(90),
    ),
  ).annotate({
    description:
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
  }),
  longitude: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(-180),
      Schema.isLessThanOrEqualTo(180),
    ),
  ).annotate({
    description:
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
  }),
  distance: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'The distance from the input location to this exact zip code in miles.\n',
  }),
}).annotate({
  description:
    'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
})

export type LocationAnalysis = Schema.Schema.Type<typeof LocationAnalysisSchema>

export const AddressesSchema = Schema.Struct({
  components: Schema.optionalKey(ComponentsSchema),
  location_analysis: Schema.optionalKey(LocationAnalysisSchema),
})

export type Addresses = Schema.Schema.Type<typeof AddressesSchema>

export const ReverseGeocodeSchema = Schema.Struct({
  id: Schema.optionalKey(ReverseGeocodeIdSchema),
  addresses: Schema.optionalKey(
    Schema.Array(AddressesSchema).annotate({ description: 'list of addresses\n' }),
  ),
  object: Schema.Literal('us_reverse_geocode_lookup')
    .pipe(Schema.withDecodingDefault(Effect.succeed('us_reverse_geocode_lookup')))
    .annotate({ description: 'Value is resource type.' }),
})

export type ReverseGeocode = Schema.Schema.Type<typeof ReverseGeocodeSchema>

export const SingleLineAddressSchema = Schema.Struct({
  address: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
  }),
})

export type SingleLineAddress = Schema.Schema.Type<typeof SingleLineAddressSchema>

export const UsVerificationsWritableSchema = Schema.Union([
  MultipleComponentsSchema,
  SingleLineAddressSchema,
])

export type UsVerificationsWritable = Schema.Schema.Type<typeof UsVerificationsWritableSchema>

export const Zip5Schema = Schema.Struct({
  zip_code: Schema.String.check(Schema.isPattern(/^\d{5}$/)).annotate({
    description: 'A 5-digit ZIP code.',
    jsonSchemaExamples: ['94107'],
  }),
})

export type Zip5 = Schema.Schema.Type<typeof Zip5Schema>

export const ZipIdSchema = Schema.String.check(Schema.isPattern(/^us_zip_[a-zA-Z0-9]+$/)).annotate({
  description: 'Unique identifier prefixed with `us_zip_`.',
})

export type ZipId = Schema.Schema.Type<typeof ZipIdSchema>

export const ZipLookupCitySchema = Schema.Struct({
  city: CitySchema,
  state: StateSchema,
  county: CountySchema,
  county_fips: CountyFipsSchema,
  preferred: Schema.Boolean.annotate({
    description:
      'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
    jsonSchemaExamples: [true],
  }),
})

export type ZipLookupCity = Schema.Schema.Type<typeof ZipLookupCitySchema>

export const ZipSchema = (() => {
  const M0 = Zip5Schema
  const M1 = Schema.Struct({
    id: ZipIdSchema,
    cities: Schema.Array(ZipLookupCitySchema).annotate({
      description:
        'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
    }),
    zip_code_type: ZipCodeTypeSchema,
    object: Schema.Literal('us_zip_lookup')
      .pipe(Schema.withDecodingDefault(Effect.succeed('us_zip_lookup')))
      .annotate({ description: 'Value is resource type.' }),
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

export type Zip = Schema.Schema.Type<typeof ZipSchema>

export const PostcardTypesSchema = Schema.Literals([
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
]).annotate({ description: 'Unique identifier referring to status of postcard' })

export type PostcardTypes = Schema.Schema.Type<typeof PostcardTypesSchema>

export const SelfMailerTypesSchema = Schema.Literals([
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
]).annotate({ description: 'Unique identifier referring to status of self mailer' })

export type SelfMailerTypes = Schema.Schema.Type<typeof SelfMailerTypesSchema>

export const LetterTypesSchema = Schema.Literals([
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
]).annotate({ description: 'Unique identifier referring to status of letter' })

export type LetterTypes = Schema.Schema.Type<typeof LetterTypesSchema>

export const CheckTypesSchema = Schema.Literals([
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
]).annotate({ description: 'Unique identifier referring to status of check' })

export type CheckTypes = Schema.Schema.Type<typeof CheckTypesSchema>

export const AddressTypesSchema = Schema.Literals(['address.created', 'address.deleted']).annotate({
  description: 'Unique identifier referring to status of address',
})

export type AddressTypes = Schema.Schema.Type<typeof AddressTypesSchema>

export const BankAccountTypesSchema = Schema.Literals([
  'bank_account.created',
  'bank_account.deleted',
  'bank_account.verified',
]).annotate({ description: 'Unique identifier referring to status of bank account' })

export type BankAccountTypes = Schema.Schema.Type<typeof BankAccountTypesSchema>

export const EventTypeSchema = Schema.Struct({
  id: Schema.Union([
    PostcardTypesSchema,
    SelfMailerTypesSchema,
    LetterTypesSchema,
    CheckTypesSchema,
    AddressTypesSchema,
    BankAccountTypesSchema,
  ]),
  enabled_for_test: Schema.Boolean.annotate({
    description:
      'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
  }),
  resource: Schema.Literals([
    'postcards',
    'self mailers',
    'letters',
    'checks',
    'addresses',
    'bank accounts',
  ]),
  object: Schema.Literal('event_type')
    .pipe(Schema.withDecodingDefault(Effect.succeed('event_type')))
    .annotate({ description: 'Value is resource type.' }),
})

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventsSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^evt_[a-zA-Z0-9_]+$/)).annotate({
    description: 'Unique identifier prefixed with `evt_`.',
  }),
  body: Schema.Struct({}).annotate({
    description:
      'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
  }),
  reference_id: Schema.String.annotate({
    description: 'Unique identifier of the related resource for the event.',
  }),
  event_type: EventTypeSchema,
  date_created: DateCreatedSchema,
  object: Schema.Literal('event')
    .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
    .annotate({ description: 'Value is resource type.' }),
})

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
  .annotate({ jsonSchemaExamples: [10] })
export const BeforeAfterParamsSchema = Schema.Struct({
  before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
    }),
  ),
  after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
    }),
  ),
}).check(
  Schema.makeFilter((input) => Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input)),
)
export const IncludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DateCreatedParamsSchema = DateFilterSchema
export const MetadataParamsSchema = MetadataSchema
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const DateModifiedParamsSchema = DateFilterSchema
export const SendDateParamsSchema = SendDateSchema
export const MailTypeParamsSchema = MailTypeSchema
export const SortByParamsSchema = Schema.Struct({
  date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
  send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
}).check(
  Schema.makeFilter((input) => Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input)),
)
export const CampaignIdParamsSchema = CampaignIdSchema
export const StatusParamsSchema = StatusSchema
export const IdemHeaderParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
export const IdemQueryParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
export const LangSpecParamsSchema = Schema.Literals(['native', 'match'])
export const ScheduledParamsSchema = Schema.String.check(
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
export const LobVersionParamsSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
).annotate({ jsonSchemaExamples: ['2024-01-01'] })

export const RatelimitLimitHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [150],
})
export const RatelimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [100],
})
export const RatelimitResetHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [1528749846],
})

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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(AddressSchema).annotate({ description: 'list of addresses' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(BankAccountSchema).annotate({ description: 'list of bank_accounts' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(BookletSchema).annotate({ description: 'list of booklets' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CampaignSchema).annotate({ description: 'list of campaigns' }),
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
      })(),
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
      schema: Schema.Struct({
        id: Schema.optionalKey(CmpIdSchema),
        deleted: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'True if the resource has been successfully deleted.',
          }),
        ),
      }).annotate({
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CheckSchema).annotate({ description: 'list of checks' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ResponseSchema).annotate({
              description: 'list of Informed Delivery campaigns',
            }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LetterSchema).annotate({ description: 'list of letters' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PostcardSchema).annotate({ description: 'list of postcards' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(SelfMailerSchema).annotate({ description: 'list of self_mailers' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(SnapPackSchema).annotate({ description: 'list of snap_packs' }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TemplateVersionSchema).annotate({
              description: 'list of template versions',
            }),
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
      })(),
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
      schema: (() => {
        const M0 = ListSchema
        const M1 = Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TemplateSchema).annotate({ description: 'list of templates' }),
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
      })(),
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
      schema: Schema.Array(UploadSchema),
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
      schema: Schema.Struct({
        detail: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
              msg: Schema.String,
              type: Schema.String,
            }),
          ),
        ),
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
      schema: Schema.Struct({
        code: Schema.Literals([400, 404]).annotate({
          description: 'A conventional HTTP status code',
        }),
        message: Schema.String.annotate({
          description: 'A human-readable message with more details about the error',
        }),
        errors: Schema.Array(Schema.String).annotate({
          description: 'An array of pre-defined strings that identify an error',
        }),
      }).annotate({
        jsonSchemaExamples: [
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
      schema: Schema.Union([TrackingEventNormalSchema, TrackingEventCertifiedSchema]),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(AddressSchema).annotate({ description: 'list of addresses' }),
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
    })(),
  ),
})

export const postAddressesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(AddressEditableSchema),
  json: Schema.toStandardSchemaV1(AddressEditableSchema),
  response: Schema.toStandardSchemaV1(AddressSchema),
})

export const getAddressesAdrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adr_id: AdrIdSchema })),
  response: Schema.toStandardSchemaV1(AddressSchema),
})

export const deleteAddressesAdrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adr_id: AdrIdSchema })),
  response: Schema.toStandardSchemaV1(AddressDeletionSchema),
})

export const postBankAccountsBankIdVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          amounts: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(100),
                  ),
              ).check(Schema.isBetweenLength(2, 2)),
            ),
          ).annotate({
            description:
              'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['amounts'].includes(key))),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          descriptor_code: Schema.String.check(
            Schema.isPattern(/^[Ss][Mm][A-Za-z0-9]{4}$/),
            Schema.makeFilter((input) => [...input].length === 6, {
              expected: 'a string of 6 characters',
            }),
          ).annotate({
            description:
              'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['descriptor_code'].includes(key)),
        ),
      ),
    ]),
  ),
  json: Schema.toStandardSchemaV1(BankAccountVerifySchema),
})

export const getBankAccountsBankIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema })),
})

export const deleteBankAccountsBankIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema })),
  response: Schema.toStandardSchemaV1(BankDeletionSchema),
})

export const getBankAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(BankAccountSchema).annotate({ description: 'list of bank_accounts' }),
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
    })(),
  ),
})

export const postBankAccountsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BankAccountBaseSchema),
  json: Schema.toStandardSchemaV1(BankAccountBaseSchema),
})

export const getBillingGroupsBgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bg_id: BgIdSchema })),
})

export const postBillingGroupsBgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bg_id: BgIdSchema })),
  form: Schema.toStandardSchemaV1(BillingGroupBaseSchema),
  json: Schema.toStandardSchemaV1(BillingGroupBaseSchema),
})

export const getBillingGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      date_modified: Schema.optionalKey(DateFilterSchema),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          date_modified: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
    }),
  ),
})

export const postBillingGroupsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BillingGroupEditableSchema),
  json: Schema.toStandardSchemaV1(BillingGroupEditableSchema),
})

export const getBookletsBookletIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ booklet_id: BookletIdSchema })),
})

export const deleteBookletsBookletIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ booklet_id: BookletIdSchema })),
  response: Schema.toStandardSchemaV1(BookletDeletionSchema),
})

export const getBookletsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      status: Schema.optionalKey(StatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(BookletSchema).annotate({ description: 'list of booklets' }),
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
    })(),
  ),
})

export const postBookletsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    (() => {
      const M0 = InputToSchema
      const M1 = InputFromSchema
      const M2 = Schema.Struct({
        description: Schema.optionalKey(ResourceDescriptionSchema),
        metadata: Schema.optionalKey(MetadataSchema),
        mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
          .annotate({
            description:
              'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
          }),
        merge_variables: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
          ).annotate({
            description:
              'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
          }),
        ),
        send_date: Schema.optionalKey(SendDateSchema),
        print_speed: Schema.NullOr(Schema.Literal('core'))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
          .annotate({
            description:
              'A string designating the mail speed type:\n* `core` - 2 production business days\n',
          }),
      })
      const M3 = Schema.StructWithRest(
        Schema.Struct({
          file: BookletFileSchema,
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
          qr_code: Schema.optionalKey(
            Schema.Struct({
              position: Schema.Literal('relative').annotate({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
              top: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  }),
              ),
              right: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  }),
              ),
              left: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  }),
              ),
              bottom: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  }),
              ),
              redirect_url: Schema.String.annotate({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
              width: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                .annotate({
                  description:
                    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                }),
              pages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                    ).annotate({
                      description:
                        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                }),
              ),
              style: Schema.optionalKey(
                Schema.Struct({
                  background_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                  foreground_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                }).annotate({ description: 'Customizes the appearance of the QR code.' }),
              ),
            }).annotate({
              description:
                'Customize and place a QR code on the creative at the required position.',
            }),
          ),
          use_type: BookletUseTypeSchema,
          fsc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
            }),
          size: Schema.Literal('8.375x5.375')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('8.375x5.375')))
            .annotate({ description: 'Specifies the size of the booklet.\n' }),
          pages: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
            }),
          source_material: Schema.Literal('60# Gloss Text')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('60# Gloss Text')))
            .annotate({
              description:
                "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
            }),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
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
    })(),
  ),
  json: Schema.toStandardSchemaV1(BookletEditableSchema),
})

export const getBuckslipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
})

export const postBuckslipsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        description: Schema.optionalKey(BuckslipDescriptionSchema),
        size: Schema.Literal('8.75x3.75')
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('8.75x3.75')))
          .annotate({ description: 'The size of the buckslip' }),
      }).fields,
      ...Schema.Struct({
        front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
          description: 'A PDF template for the front of the buckslip',
        }),
        back: Schema.optionalKey(
          Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
            description: 'A PDF template for the back of the buckslip',
          }),
        ),
      }).fields,
    }),
  ),
  json: Schema.toStandardSchemaV1(BuckslipEditableSchema),
})

export const getBuckslipsBuckslipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })),
})

export const deleteBuckslipsBuckslipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })),
  response: Schema.toStandardSchemaV1(BuckslipDeletionSchema),
})

export const patchBuckslipsBuckslipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(BuckslipDescriptionSchema),
      auto_reorder: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Allows for auto reordering' }),
      ),
      reorder_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(5000), Schema.isLessThanOrEqualTo(10000000))
          .annotate({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BuckslipUpdatableSchema),
})

export const getBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const postBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buckslip_id: BuckslipIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(5000),
          Schema.isLessThanOrEqualTo(10000000),
        )
        .annotate({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BuckslipOrderEditableSchema),
})

export const postBulkUsVerificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      case: Schema.Literals(['upper', 'proper']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('upper')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      addresses: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(MultipleComponentsSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(20),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MultipleComponentsListSchema),
  response: Schema.toStandardSchemaV1(UsVerificationsSchema),
})

export const postBulkIntlVerificationsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      addresses: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(MultipleComponentsIntlSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(20),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IntlVerificationsPayloadSchema),
  response: Schema.toStandardSchemaV1(IntlVerificationsSchema),
})

export const getCampaignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      include: Schema.optionalKey(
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
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(CampaignSchema).annotate({ description: 'list of campaigns' }),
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
    })(),
  ),
})

export const postCampaignsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      billing_group_id: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isPattern(/^bg_[a-zA-Z0-9]+$/))).annotate({
          description: 'Unique identifier prefixed with `bg_`.',
        }),
      ),
      name: Schema.String.annotate({ description: 'Name of the campaign.' }),
      description: Schema.optionalKey(ResourceDescriptionSchema),
      schedule_type: CmpScheduleTypeSchema,
      target_delivery_date: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        }),
      ),
      send_date: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        }),
      ),
      cancel_window_campaign_minutes: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ).annotate({
          description: 'A window, in minutes, within which the campaign can be canceled.',
        }),
      ),
      metadata: Schema.optionalKey(MetadataSchema),
      use_type: CmpUseTypeSchema,
      auto_cancel_if_ncoa: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          }),
      ),
      print_speed: Schema.NullOr(Schema.Literal('core'))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
        .annotate({
          description:
            'A string designating the mail speed type:\n* `core` - 2 production business days\n',
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignWritableSchema),
})

export const getCampaignsCmpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema })),
})

export const deleteCampaignsCmpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(CmpIdSchema),
      deleted: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'True if the resource has been successfully deleted.',
        }),
      ),
    }).annotate({
      description:
        "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
    }),
  ),
})

export const patchCampaignsCmpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(ResourceDescriptionSchema),
      schedule_type: Schema.optionalKey(CmpScheduleTypeSchema),
      target_delivery_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        }),
      ),
      send_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        }),
      ),
      cancel_window_campaign_minutes: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description: 'A window, in minutes, within which the campaign can be canceled.',
          }),
      ),
      metadata: Schema.optionalKey(MetadataSchema),
      is_draft: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
          }),
      ),
      use_type: Schema.optionalKey(CmpUseTypeSchema),
      auto_cancel_if_ncoa: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CampaignUpdatableSchema),
})

export const postCampaignsCmpIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema })),
})

export const getCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
})

export const postCardsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        description: Schema.optionalKey(CardDescriptionSchema),
        size: Schema.Literals(['3.375x2.125', '2.125x3.375'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('2.125x3.375')))
          .annotate({ description: 'The size of the card' }),
      }).fields,
      ...Schema.Struct({
        front: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema]).annotate({
          description: 'A PDF template for the front of the card',
        }),
        back: Schema.Union([RemoteFileUrlSchema, LocalFilePathSchema])
          .pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
              ),
            ),
          )
          .annotate({ description: 'A PDF template for the back of the card' }),
      }).fields,
    }),
  ),
  json: Schema.toStandardSchemaV1(CardEditableSchema),
})

export const getCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })),
})

export const postCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(CardDescriptionSchema),
      auto_reorder: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Allows for auto reordering' }),
      ),
      reorder_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(10000), Schema.isLessThanOrEqualTo(10000000))
          .annotate({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardUpdatableSchema),
})

export const deleteCardsCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })),
  response: Schema.toStandardSchemaV1(CardDeletionSchema),
})

export const getCardsCardIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const postCardsCardIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ card_id: CardIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10000),
          Schema.isLessThanOrEqualTo(10000000),
        )
        .annotate({ description: 'The quantity of cards in the order (minimum 10,000).' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardOrderEditableSchema),
})

export const getChecksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      scheduled: Schema.optionalKey(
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
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      status: Schema.optionalKey(StatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(CheckSchema).annotate({ description: 'list of checks' }),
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
    })(),
  ),
})

export const postChecksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown.check(
        Schema.makeFilter((input) =>
          Schema.is(
            (() => {
              const M0 = Schema.Struct({
                ...Schema.Struct({
                  description: Schema.optionalKey(ResourceDescriptionSchema),
                  metadata: Schema.optionalKey(MetadataSchema),
                  merge_variables: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                    ).annotate({
                      description:
                        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    }),
                  ),
                  send_date: Schema.optionalKey(SendDateSchema),
                }).fields,
                ...Schema.Struct({
                  mail_type: Schema.Literal('usps_first_class')
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                    .annotate({ description: 'Checks must be sent `usps_first_class`' }),
                  memo: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 40, {
                          expected: 'a string of at most 40 characters',
                        }),
                      ),
                    ).annotate({ description: 'Text to include on the memo line of the check.' }),
                  ),
                  check_number: Schema.optionalKey(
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
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(500000000),
                      )
                      .annotate({
                        description:
                          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                      }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 400, {
                        expected: 'a string of at most 400 characters',
                      }),
                    ).annotate({
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    }),
                  ),
                  use_type: Schema.optionalKey(ChkUseTypeSchema),
                }).fields,
              })
              const M1 = CheckInputToSchema
              const M2 = Schema.StructWithRest(
                Schema.Struct({
                  from: Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  }),
                  bank_account: (() => {
                    const M0 = BankIdNoDescriptionSchema
                    const M1 = Schema.String.annotate({
                      description: 'The id for a verified bank account.',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  amount: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                    .check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      Schema.isLessThanOrEqualTo(999999.99),
                    )
                    .annotate({
                      description:
                        'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                    }),
                  logo: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                      Schema.String.check(
                        Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                    ]).annotate({
                      description:
                        'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    }),
                  ),
                  check_bottom: Schema.optionalKey(CheckBottomSchema),
                  attachment: Schema.optionalKey(
                    Schema.Union([
                      HtmlStringSchema,
                      TmplIdSchema,
                      RemoteFileUrlSchema,
                      LocalFilePathSchema,
                    ]).annotate({
                      description:
                        'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    }),
                  ),
                  billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
                  use_type: ChkUseTypeSchema,
                  service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
                  print_speed: Schema.NullOr(Schema.Literal('core'))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
                    .annotate({
                      description:
                        'A string designating the mail speed type:\n* `core` - 2 production business days\n',
                    }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          )(input),
        ),
      ),
      Schema.Unknown.check(
        Schema.makeFilter((input) =>
          Schema.is(
            (() => {
              const M0 = Schema.Struct({
                ...Schema.Struct({
                  description: Schema.optionalKey(ResourceDescriptionSchema),
                  metadata: Schema.optionalKey(MetadataSchema),
                  merge_variables: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                    ).annotate({
                      description:
                        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    }),
                  ),
                  send_date: Schema.optionalKey(SendDateSchema),
                }).fields,
                ...Schema.Struct({
                  mail_type: Schema.Literal('usps_first_class')
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                    .annotate({ description: 'Checks must be sent `usps_first_class`' }),
                  memo: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 40, {
                          expected: 'a string of at most 40 characters',
                        }),
                      ),
                    ).annotate({ description: 'Text to include on the memo line of the check.' }),
                  ),
                  check_number: Schema.optionalKey(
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
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(500000000),
                      )
                      .annotate({
                        description:
                          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                      }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 400, {
                        expected: 'a string of at most 400 characters',
                      }),
                    ).annotate({
                      description:
                        'Max of 400 characters to be included at the bottom of the check page.',
                    }),
                  ),
                  use_type: Schema.optionalKey(ChkUseTypeSchema),
                }).fields,
              })
              const M1 = CheckInputToSchema
              const M2 = Schema.StructWithRest(
                Schema.Struct({
                  from: Schema.Union([AdrIdSchema, InlineAddressUsSchema]).annotate({
                    description:
                      'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
                  }),
                  bank_account: (() => {
                    const M0 = BankIdNoDescriptionSchema
                    const M1 = Schema.String.annotate({
                      description: 'The id for a verified bank account.',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  amount: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                    .check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                      Schema.isLessThanOrEqualTo(999999.99),
                    )
                    .annotate({
                      description:
                        'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
                    }),
                  logo: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                      Schema.String.check(
                        Schema.isPattern(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                      ),
                    ]).annotate({
                      description:
                        'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                    }),
                  ),
                  check_bottom: Schema.optionalKey(CheckBottomSchema),
                  attachment: Schema.optionalKey(
                    Schema.Union([
                      HtmlStringSchema,
                      TmplIdSchema,
                      RemoteFileUrlSchema,
                      LocalFilePathSchema,
                    ]).annotate({
                      description:
                        'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                    }),
                  ),
                  billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
                  use_type: ChkUseTypeSchema,
                  service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
                  print_speed: Schema.NullOr(Schema.Literal('core'))
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
                    .annotate({
                      description:
                        'A string designating the mail speed type:\n* `core` - 2 production business days\n',
                    }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          )(input),
        ),
      ),
    ]),
  ),
  json: Schema.toStandardSchemaV1(CheckEditableSchema),
})

export const getChecksChkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chk_id: ChkIdSchema })),
})

export const deleteChecksChkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chk_id: ChkIdSchema })),
  response: Schema.toStandardSchemaV1(CheckDeletionSchema),
})

export const postCreativesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({
          resource_type: Schema.Literal('postcard').annotate({
            description: 'Mailpiece type for the creative',
          }),
          campaign_id: CmpIdSchema,
          front: CrvFrontSchema,
          back: CrvBackSchema,
          details: Schema.StructWithRest(
            Schema.Struct({
              mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                .annotate({
                  description:
                    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                }),
              size: Schema.Literals(['4x6', '6x9', '6x11'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('4x6')))
                .annotate({
                  description:
                    'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
                }),
              qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
            .annotate({
              description:
                'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
            }),
        })
        const M1 = CreativeBaseSchema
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
        const M0 = Schema.StructWithRest(
          Schema.Struct({
            resource_type: Schema.Literal('letter').annotate({
              description: 'Mailpiece type for the creative',
            }),
            campaign_id: CmpIdSchema,
            details: Schema.Struct({
              address_placement: Schema.Literals([
                'top_first_page',
                'insert_blank_page',
                'bottom_first_page_center',
                'bottom_first_page',
              ])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('top_first_page')))
                .annotate({
                  description:
                    'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
                }),
              add_on_types: Schema.optionalKey(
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
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(LetterAddOnTypesSchema).check(
                            Schema.isMinLength(0),
                            Schema.isMaxLength(3),
                          ),
                        ),
                      ),
                    ),
                  ),
                ).annotate({
                  description: 'An array containing the types of add-ons for the Letter Creative.',
                }),
              ),
              buckslips: Schema.optionalKey(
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
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(BuckslipIdSchema).check(
                            Schema.isMinLength(0),
                            Schema.isMaxLength(1),
                          ),
                        ),
                      ),
                    ),
                  ),
                ).annotate({
                  description:
                    'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                }),
              ),
              cards: Schema.optionalKey(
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
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(CardIdSchema).check(
                            Schema.isMinLength(0),
                            Schema.isMaxLength(1),
                          ),
                        ),
                      ),
                    ),
                  ),
                ).annotate({
                  description:
                    'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                }),
              ),
              color: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description:
                    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                }),
              custom_envelope: Schema.optionalKey(UserProvidedSchema),
              double_sided: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
                .annotate({
                  description:
                    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                }),
              extra_service: Schema.optionalKey(ExtraServiceSchema),
              mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                .annotate({
                  description:
                    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                }),
              qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
            }).annotate({
              description:
                'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
            }),
            file: CrvFileSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['from'].every((key) => key in input)))
        const M1 = CreativeBaseSchema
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
        const M0 = Schema.Struct({
          resource_type: Schema.Literal('self_mailer').annotate({
            description: 'Mailpiece type for the creative',
          }),
          campaign_id: CmpIdSchema,
          inside: CrvInsideSchema,
          outside: CrvOutsideSchema,
          details: Schema.StructWithRest(
            Schema.Struct({
              mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
                .annotate({
                  description:
                    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
                }),
              size: Schema.Literals([
                '6x18_bifold',
                '11x9_bifold',
                '12x9_bifold',
                '17.75x9_trifold',
              ])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('6x18_bifold')))
                .annotate({
                  description:
                    'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
                }),
              qr_code: Schema.optionalKey(QrCodeCampaignsSchema),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
            .annotate({
              description:
                'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
            }),
        })
        const M1 = CreativeBaseSchema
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
    ]),
  ),
  json: Schema.toStandardSchemaV1(CreativeWritableSchema),
})

export const getCreativesCrvIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ crv_id: CrvIdSchema })),
})

export const patchCreativesCrvIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ crv_id: CrvIdSchema })),
  form: Schema.toStandardSchemaV1(CreativeBaseSchema),
  json: Schema.toStandardSchemaV1(CreativeBaseSchema),
})

export const postIdentityValidationHandler = defineHandler({
  form: Schema.toStandardSchemaV1(IdentityValidationWritableSchema),
  json: Schema.toStandardSchemaV1(IdentityValidationWritableSchema),
  response: Schema.toStandardSchemaV1(IdentityValidationSchema),
})

export const getInformedDeliveryCampaignsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(ResponseSchema).annotate({
            description: 'list of Informed Delivery campaigns',
          }),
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
    })(),
  ),
})

export const postInformedDeliveryCampaignsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        quantity: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(10000000),
            )
            .annotate({
              description:
                'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
            }),
        ),
        status: Schema.optionalKey(Schema.String),
        ride_along_url: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^https:\/\/.{5,247}$/),
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
          }),
        ),
        start_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
          }),
        ),
        brand_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
          }),
        ),
        usps_title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique title for the campaign. One will be auto generated if not provided.',
          }),
        ),
        lob_campaign_id: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/))).annotate({
            description:
              'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
          }),
        ),
      }).fields,
      ...Schema.Struct({
        ride_along_image: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          }),
        ),
        representative_image: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          }),
        ),
      }).fields,
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.StructWithRest(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.Literal('pending_approval').annotate({
                  description:
                    'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every(
                (key) => key in input,
              ),
            ),
          ),
        )(input),
      ),
    ),
  ),
})

export const getInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ usps_campaign_id: UspsCampaignIdSchema })),
})

export const patchInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ usps_campaign_id: UspsCampaignIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        ...Schema.Struct({
          quantity: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(10000000),
              )
              .annotate({
                description:
                  'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
              }),
          ),
          status: Schema.optionalKey(Schema.String),
          ride_along_url: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^https:\/\/.{5,247}$/),
              Schema.makeFilter((input) => [...input].length >= 10, {
                expected: 'a string of at least 10 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
            }),
          ),
          brand_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
            }),
          ),
          usps_title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique title for the campaign. One will be auto generated if not provided.',
            }),
          ),
          lob_campaign_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/))).annotate({
              description:
                'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
            }),
          ),
        }).fields,
        ...Schema.Struct({
          ride_along_image: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            }),
          ),
          representative_image: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            }),
          ),
        }).fields,
      }).fields,
      ...Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('approved').annotate({
            description:
              'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
          }),
        ),
      }).fields,
    }),
  ),
})

export const postIntlVerificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])) }),
  ),
  form: Schema.toStandardSchemaV1(IntlVerificationWritableSchema),
  json: Schema.toStandardSchemaV1(IntlVerificationWritableSchema),
  response: Schema.toStandardSchemaV1(IntlVerificationSchema),
})

export const getLettersLtrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ltr_id: LtrIdSchema })),
})

export const deleteLettersLtrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ltr_id: LtrIdSchema })),
  response: Schema.toStandardSchemaV1(LetterDeletionSchema),
})

export const getLettersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      status: Schema.optionalKey(StatusSchema),
      color: Schema.optionalKey(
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
      scheduled: Schema.optionalKey(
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
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(LetterSchema).annotate({ description: 'list of letters' }),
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
    })(),
  ),
})

export const postLettersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
      'lob-version': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)).annotate({
          jsonSchemaExamples: ['2024-01-01'],
        }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    (() => {
      const M0 = InputToSchema
      const M1 = InputFromSchema
      const M2 = Schema.Struct({
        description: Schema.optionalKey(ResourceDescriptionSchema),
        metadata: Schema.optionalKey(MetadataSchema),
        mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
          .annotate({
            description:
              'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
          }),
        merge_variables: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
          ).annotate({
            description:
              'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
          }),
        ),
        send_date: Schema.optionalKey(SendDateSchema),
        print_speed: Schema.NullOr(Schema.Literal('core'))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
          .annotate({
            description:
              'A string designating the mail speed type:\n* `core` - 2 production business days\n',
          }),
      })
      const M3 = Schema.StructWithRest(
        Schema.Struct({
          file: LtrFileSchema,
          extra_service: Schema.optionalKey(ExtraServiceSchema),
          cards: Schema.optionalKey(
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(CardIdSchema).check(
                        Schema.isMinLength(0),
                        Schema.isMaxLength(1),
                      ),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
            }),
          ),
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          color: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            })
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          double_sided: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
            }),
          address_placement: Schema.Literals([
            'top_first_page',
            'insert_blank_page',
            'bottom_first_page_center',
            'bottom_first_page',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('top_first_page')))
            .annotate({
              description:
                'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
            }),
          return_envelope: Schema.Union([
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
            Schema.String,
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
            }),
          perforated_page: Schema.optionalKey(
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
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description:
                'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
            }),
          ),
          custom_envelope: Schema.optionalKey(UserProvidedSchema),
          billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
          qr_code: Schema.optionalKey(
            Schema.Struct({
              position: Schema.Literal('relative').annotate({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
              top: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  }),
              ),
              right: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  }),
              ),
              left: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  }),
              ),
              bottom: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  }),
              ),
              redirect_url: Schema.String.annotate({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
              width: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                .annotate({
                  description:
                    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                }),
              pages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                    ).annotate({
                      description:
                        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                }),
              ),
              style: Schema.optionalKey(
                Schema.Struct({
                  background_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                  foreground_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                }).annotate({ description: 'Customizes the appearance of the QR code.' }),
              ),
            }).annotate({
              description:
                'Customize and place a QR code on the creative at the required position.',
            }),
          ),
          use_type: LtrUseTypeSchema,
          service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
          fsc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
            }),
          size: Schema.Literals(['us_letter', 'us_legal'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('us_letter')))
            .annotate({
              description:
                'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
            }),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['to', 'from'].every((key) => key in input)))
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
    })(),
  ),
  json: Schema.toStandardSchemaV1(LetterEditableSchema),
})

export const getPostcardsPscIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ psc_id: PscIdSchema })),
})

export const deletePostcardsPscIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ psc_id: PscIdSchema })),
  response: Schema.toStandardSchemaV1(PostcardDeletionSchema),
})

export const getPostcardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      status: Schema.optionalKey(StatusSchema),
      size: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['4x6', '6x9', '6x11'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('4x6')))
              .annotate({
                description:
                  'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
              }),
          ),
        ),
      ),
      scheduled: Schema.optionalKey(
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
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(PostcardSchema).annotate({ description: 'list of postcards' }),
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
    })(),
  ),
})

export const postPostcardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        ...Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          merge_variables: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({
              description:
                'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            }),
          ),
          send_date: Schema.optionalKey(SendDateSchema),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }).fields,
        ...Schema.Struct({
          size: Schema.Literals(['4x6', '6x9', '6x11'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('4x6')))
            .annotate({
              description:
                'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
            }),
        }).fields,
      })
      const M1 = InputToSchema
      const M2 = InputFromUsSchema
      const M3 = Schema.StructWithRest(
        Schema.Struct({
          front: PscFrontSchema,
          back: PscBackSchema,
          billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
          qr_code: Schema.optionalKey(
            Schema.Struct({
              position: Schema.Literal('relative').annotate({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
              top: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  }),
              ),
              right: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  }),
              ),
              left: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  }),
              ),
              bottom: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  }),
              ),
              redirect_url: Schema.String.annotate({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
              width: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                .annotate({
                  description:
                    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                }),
              pages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                    ).annotate({
                      description:
                        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                }),
              ),
              style: Schema.optionalKey(
                Schema.Struct({
                  background_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                  foreground_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                }).annotate({ description: 'Customizes the appearance of the QR code.' }),
              ),
            }).annotate({
              description:
                'Customize and place a QR code on the creative at the required position.',
            }),
          ),
          use_type: PscUseTypeSchema,
          service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
          fsc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
            }),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
    })(),
  ),
  json: Schema.toStandardSchemaV1(PostcardEditableSchema),
})

export const getQrCodeAnalyticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      scanned: Schema.optionalKey(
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
      resource_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown).check(Schema.isMaxLength(100))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
})

export const getDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainResponseSchema),
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainDeleteSchema),
})

export const getDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.Literals(['configured', 'not_configured'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DomainsResponseSchema),
})

export const postDomainsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(DomainsSchema),
  json: Schema.toStandardSchemaV1(DomainsSchema),
  response: Schema.toStandardSchemaV1(DomainResponseSchema),
})

export const getLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})

export const deleteLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })),
  response: Schema.toStandardSchemaV1(LinkDeleteResponseSchema),
})

export const patchLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ link_id: Schema.String })),
  form: Schema.toStandardSchemaV1(LinkUpdateSchema),
  json: Schema.toStandardSchemaV1(LinkUpdateSchema),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})

export const getLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      domain_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(dom)_[a-zA-Z0-9]+$/))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinksResponseSchema),
})

export const postLinksHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the URL.' })),
      redirect_link: RedirectLinkSchema,
      domain: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('lob.st'))).annotate(
        { description: 'The registered domain to be used for the short URL.' },
      ),
      slug: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The unique path for the shortened URL, if empty a unique path will be used.',
        }),
      ),
      metadata: Schema.optionalKey(MetadataSchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(LinkSingleSchema),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})

export const getResourceProofsResPrfIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ res_prf_id: ResPrfIdSchema })),
})

export const patchResourceProofsResPrfIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ res_prf_id: ResPrfIdSchema })),
  json: Schema.toStandardSchemaV1(ResourceProofUpdatableSchema),
})

export const postResourceProofsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResourceProofEditableSchema),
})

export const getSelfMailersSfmIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sfm_id: SfmIdSchema })),
})

export const deleteSelfMailersSfmIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sfm_id: SfmIdSchema })),
  response: Schema.toStandardSchemaV1(SelfMailerDeletionSchema),
})

export const getSelfMailersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      size: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('6x18_bifold')))
              .annotate({
                description:
                  'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
              }),
          ),
        ),
      ),
      scheduled: Schema.optionalKey(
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
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      status: Schema.optionalKey(StatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(SelfMailerSchema).annotate({ description: 'list of self_mailers' }),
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
    })(),
  ),
})

export const postSelfMailersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        ...Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          merge_variables: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({
              description:
                'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            }),
          ),
          send_date: Schema.optionalKey(SendDateSchema),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }).fields,
        ...Schema.Struct({
          size: Schema.Literals(['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('6x18_bifold')))
            .annotate({
              description:
                'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
            }),
        }).fields,
      })
      const M1 = InputToSchema
      const M2 = InputFromUsSchema
      const M3 = Schema.StructWithRest(
        Schema.Struct({
          inside: Schema.Union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            LocalFilePathSchema,
          ]).annotate({
            description:
              'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
          outside: Schema.Union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            LocalFilePathSchema,
          ]).annotate({
            description:
              'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
          billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
          qr_code: Schema.optionalKey(
            Schema.Struct({
              position: Schema.Literal('relative').annotate({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
              top: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  }),
              ),
              right: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  }),
              ),
              left: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  }),
              ),
              bottom: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  }),
              ),
              redirect_url: Schema.String.annotate({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
              width: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                .annotate({
                  description:
                    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                }),
              pages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                    ).annotate({
                      description:
                        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                }),
              ),
              style: Schema.optionalKey(
                Schema.Struct({
                  background_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                  foreground_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                }).annotate({ description: 'Customizes the appearance of the QR code.' }),
              ),
            }).annotate({
              description:
                'Customize and place a QR code on the creative at the required position.',
            }),
          ),
          use_type: SfmUseTypeSchema,
          service_request_number: Schema.optionalKey(ServiceRequestNumberSchema),
          fsc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
            }),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
    })(),
  ),
  json: Schema.toStandardSchemaV1(SelfMailerEditableSchema),
})

export const getSnapPacksSnapPackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snap_pack_id: SnapPackIdSchema })),
})

export const deleteSnapPacksSnapPackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ snap_pack_id: SnapPackIdSchema })),
  response: Schema.toStandardSchemaV1(SnapPackDeletionSchema),
})

export const getSnapPacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      send_date: Schema.optionalKey(SendDateSchema),
      mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
        .annotate({
          description:
            'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        }),
      sort_by: Schema.optionalKey(
        Schema.Struct({
          date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      campaign_id: Schema.optionalKey(CampaignIdSchema),
      status: Schema.optionalKey(StatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(SnapPackSchema).annotate({ description: 'list of snap_packs' }),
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
    })(),
  ),
})

export const postSnapPacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idempotency_key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        ...Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          mail_type: Schema.Literals(['usps_first_class', 'usps_standard'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('usps_first_class')))
            .annotate({
              description:
                'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
            }),
          merge_variables: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
            ).annotate({
              description:
                'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            }),
          ),
          send_date: Schema.optionalKey(SendDateSchema),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }).fields,
        ...Schema.Struct({
          size: Schema.Literal('8.5x11')
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('8.5x11')))
            .annotate({ description: 'Specifies the size of the snap pack.' }),
        }).fields,
      })
      const M1 = InputToSchema
      const M2 = InputFromUsSchema
      const M3 = Schema.StructWithRest(
        Schema.Struct({
          inside: Schema.Union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            LocalFilePathSchema,
          ]).annotate({
            description:
              'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
          outside: Schema.Union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            LocalFilePathSchema,
          ]).annotate({
            description:
              'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
          billing_group_id: Schema.optionalKey(BillingGroupIdSchema),
          use_type: SnapPackUseTypeSchema,
          color: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            })
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          qr_code: Schema.optionalKey(
            Schema.Struct({
              position: Schema.Literal('relative').annotate({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
              top: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  }),
              ),
              right: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  }),
              ),
              left: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  }),
              ),
              bottom: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                  .annotate({
                    description:
                      'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  }),
              ),
              redirect_url: Schema.String.annotate({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
              width: Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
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
                .annotate({
                  description:
                    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                }),
              pages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                    ).annotate({
                      description:
                        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                }),
              ),
              style: Schema.optionalKey(
                Schema.Struct({
                  background_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                  foreground_color: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
                      description:
                        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                    }),
                  ),
                }).annotate({ description: 'Customizes the appearance of the QR code.' }),
              ),
            }).annotate({
              description:
                'Customize and place a QR code on the creative at the required position.',
            }),
          ),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['to'].every((key) => key in input)))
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
    })(),
  ),
  json: Schema.toStandardSchemaV1(SnapPackEditableSchema),
})

export const getTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
})

export const postTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(ResourceDescriptionSchema),
      engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
        .annotate({
          description:
            "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
        }),
      required_vars: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateVersionUpdatableSchema),
})

export const deleteTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
  response: Schema.toStandardSchemaV1(TemplateVersionDeletionSchema),
})

export const getTemplatesTmplIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(TemplateVersionSchema).annotate({
            description: 'list of template versions',
          }),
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
    })(),
  ),
})

export const postTemplatesTmplIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(ResourceDescriptionSchema),
      html: TemplateHtmlSchema,
      engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
        .annotate({
          description:
            "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
        }),
      required_vars: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateVersionWritableSchema),
})

export const getTemplatesTmplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema })),
})

export const postTemplatesTmplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema })),
  form: Schema.toStandardSchemaV1(TemplateUpdateSchema),
  json: Schema.toStandardSchemaV1(TemplateUpdateSchema),
})

export const deleteTemplatesTmplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema })),
  response: Schema.toStandardSchemaV1(TemplateDeletionSchema),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [10] }),
      'before/after': Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
          ),
        ),
      ),
      include: Schema.optionalKey(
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
      date_created: Schema.optionalKey(DateFilterSchema),
      metadata: Schema.optionalKey(MetadataSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = ListSchema
      const M1 = Schema.Struct({
        data: Schema.optionalKey(
          Schema.Array(TemplateSchema).annotate({ description: 'list of templates' }),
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
    })(),
  ),
})

export const postTemplatesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(ResourceDescriptionSchema),
      html: TemplateHtmlSchema,
      metadata: Schema.optionalKey(MetadataSchema),
      engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
        .annotate({
          description:
            "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
        }),
      required_vars: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateWritableSchema),
})

export const getUploadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ campaignId: Schema.optionalKey(CmpIdSchema) })),
  response: Schema.toStandardSchemaV1(Schema.Array(UploadSchema)),
})

export const postUploadsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UploadWritableSchema),
})

export const getUploadsUplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
})

export const deleteUploadsUplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
})

export const patchUploadsUplIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
  json: Schema.toStandardSchemaV1(UploadUpdatableSchema),
})

export const postUploadsUplIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(UploadFileSchema),
})

export const postUploadsUplIdExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['all', 'failures', 'successes'])) }),
  ),
  response: Schema.toStandardSchemaV1(UploadCreateExportSchema),
})

export const getUploadsUplIdReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['Validated', 'Failed', 'Processing'])),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            rowNumber: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The row number of the csv file containing this data.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['Validated', 'Failed', 'Processing']).annotate({
                description: 'The processing status of line item.',
              }),
            ),
            errorMessage: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The error message detailing the reason why processing the line item failed.',
              }),
            ),
            mailpieceId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The mailpiece id created from the line item when it was validated.',
              }),
            ),
            originalData: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
              }),
            ),
          }),
        ),
        next_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Url of next page of items in list.',
          }),
        ),
        prev_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Url of previous page of items in list.',
          }),
        ),
        count: CountSchema,
        total_count: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['offset'].every((key) => key in input))),
  ),
})

export const getUploadsUplIdExportsExIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: ExIdSchema,
      dateCreated: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the export was created',
      }),
      dateModified: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'A timestamp in ISO 8601 format of the date the export was last modified',
      }),
      deleted: Schema.Boolean.annotate({
        description: 'Returns as `true` if the resource has been successfully deleted.',
      }),
      s3Url: Schema.String.annotate({ description: 'The URL for the generated export file.' }),
      state: Schema.Literals(['in_progress', 'failed', 'succeeded']).annotate({
        description:
          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
      }),
      type: Schema.Literals(['all', 'failures', 'successes']).annotate({
        description: 'The export file type, which can be `all`, `failures` or `successes`.',
      }),
      uploadId: UplIdSchema,
    }),
  ),
})

export const postUsAutocompletionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      case: Schema.Literals(['upper', 'proper']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('upper')),
      ),
      valid_addresses: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([true, false])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      address_prefix: Schema.String.annotate({
        description: 'Only accepts numbers and street names in an alphanumeric format.\n',
      }),
      city: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        }),
      ),
      state: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        }),
      ),
      zip_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        }),
      ),
      geo_ip_sort: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
          }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsAutocompletionsWritableSchema),
  response: Schema.toStandardSchemaV1(UsAutocompletionsSchema),
})

export const postUsReverseGeocodeLookupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({ jsonSchemaExamples: [5] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(-90),
                Schema.isLessThanOrEqualTo(90),
              ),
          ),
        ),
      ).annotate({
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
      }),
      longitude: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(-180),
                Schema.isLessThanOrEqualTo(180),
              ),
          ),
        ),
      ).annotate({
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationSchema),
  response: Schema.toStandardSchemaV1(ReverseGeocodeSchema),
})

export const postUsVerificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      case: Schema.Literals(['upper', 'proper']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('upper')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(UsVerificationsWritableSchema),
  json: Schema.toStandardSchemaV1(UsVerificationsWritableSchema),
  response: Schema.toStandardSchemaV1(UsVerificationSchema),
})

export const postUsZipLookupsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Zip5Schema),
  json: Schema.toStandardSchemaV1(Zip5Schema),
  response: Schema.toStandardSchemaV1(ZipSchema),
})
