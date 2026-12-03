import { resolver } from 'hono-openapi'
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
})
  .annotate({ description: 'Metadata for a variable font axis.' })
  .annotate({ identifier: 'Axis' })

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
})
  .annotate({ description: 'Metadata describing a family of fonts.' })
  .annotate({ identifier: 'Webfont' })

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
})
  .annotate({
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  })
  .annotate({ identifier: 'WebfontList' })

export type WebfontList = Schema.Schema.Type<typeof WebfontListSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
