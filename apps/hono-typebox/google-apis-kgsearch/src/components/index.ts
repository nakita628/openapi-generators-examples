import { Type, Codec, type Static } from 'typebox'

export const SearchResponseSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Any({
        description:
          'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
      }),
    ),
    '@type': Type.Optional(
      Type.Any({ description: 'The schema type of top-level JSON-LD object, e.g. ItemList.' }),
    ),
    itemListElement: Type.Optional(
      Type.Array(Type.Any(), { description: 'The item list of search results.' }),
    ),
  },
  {
    description:
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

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
