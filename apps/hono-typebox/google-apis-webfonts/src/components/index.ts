import { Type, Codec, type Static } from 'typebox'

export const AxisSchema = Type.Object(
  {
    end: Type.Optional(Type.Number({ description: 'maximum value' })),
    start: Type.Optional(Type.Number({ description: 'minimum value' })),
    tag: Type.Optional(Type.String({ description: 'tag name.' })),
  },
  { description: 'Metadata for a variable font axis.' },
)

export type Axis = Static<typeof AxisSchema>

export const WebfontSchema = Type.Object(
  {
    axes: Type.Optional(Type.Array(AxisSchema, { description: 'Axis for variable fonts.' })),
    category: Type.Optional(Type.String({ description: 'The category of the font.' })),
    family: Type.Optional(Type.String({ description: 'The name of the font.' })),
    files: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'This kind represents a webfont object in the webfonts service.',
      }),
    ),
    lastModified: Type.Optional(
      Type.String({
        description: 'The date (format "yyyy-MM-dd") the font was modified for the last time.',
      }),
    ),
    menu: Type.Optional(
      Type.String({
        description:
          'Font URL for menu subset, a subset of the font that is enough to display the font name',
      }),
    ),
    subsets: Type.Optional(
      Type.Array(Type.String(), { description: 'The scripts supported by the font.' }),
    ),
    variants: Type.Optional(
      Type.Array(Type.String(), { description: 'The available variants for the font.' }),
    ),
    version: Type.Optional(Type.String({ description: 'The font version.' })),
  },
  { description: 'Metadata describing a family of fonts.' },
)

export type Webfont = Static<typeof WebfontSchema>

export const WebfontListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(WebfontSchema, {
        description: 'The list of fonts currently served by the Google Fonts API.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'This kind represents a list of webfont objects in the webfonts service.',
      }),
    ),
  },
  {
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  },
)

export type WebfontList = Static<typeof WebfontListSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
