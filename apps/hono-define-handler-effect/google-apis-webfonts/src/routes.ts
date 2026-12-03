import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AxisSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'maximum value' }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'minimum value' }),
  ),
  tag: Schema.optionalKey(Schema.String.annotate({ description: 'tag name.' })),
}).annotate({ description: 'Metadata for a variable font axis.' })

export type Axis = Schema.Schema.Type<typeof AxisSchema>

export const WebfontSchema = Schema.Struct({
  axes: Schema.optionalKey(
    Schema.Array(AxisSchema).annotate({ description: 'Axis for variable fonts.' }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category of the font.' }),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the font.' })),
  files: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This kind represents a webfont object in the webfonts service.',
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date (format "yyyy-MM-dd") the font was modified for the last time.',
    }),
  ),
  menu: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Font URL for menu subset, a subset of the font that is enough to display the font name',
    }),
  ),
  subsets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The scripts supported by the font.' }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The available variants for the font.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The font version.' })),
}).annotate({ description: 'Metadata describing a family of fonts.' })

export type Webfont = Schema.Schema.Type<typeof WebfontSchema>

export const WebfontListSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(WebfontSchema).annotate({
      description: 'The list of fonts currently served by the Google Fonts API.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This kind represents a list of webfont objects in the webfonts service.',
    }),
  ),
}).annotate({
  description: 'Response containing the list of fonts currently served by the Google Fonts API.',
})

export type WebfontList = Schema.Schema.Type<typeof WebfontListSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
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
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1WebfontsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      capability: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF']))),
        ),
      ),
      family: Schema.optionalKey(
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
      sort: Schema.optionalKey(
        Schema.Literals(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING']),
      ),
      subset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebfontListSchema),
})
