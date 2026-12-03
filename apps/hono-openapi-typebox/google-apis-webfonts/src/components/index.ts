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

export const AxisSchema = Type.Object(
  {
    end: Type.Optional(Type.Number({ description: 'maximum value' })),
    start: Type.Optional(Type.Number({ description: 'minimum value' })),
    tag: Type.Optional(Type.String({ description: 'tag name.' })),
  },
  { ref: 'Axis', description: 'Metadata for a variable font axis.' },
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
  { ref: 'Webfont', description: 'Metadata describing a family of fonts.' },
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
    ref: 'WebfontList',
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  },
)

export type WebfontList = Static<typeof WebfontListSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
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
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
