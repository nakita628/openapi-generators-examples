import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const SearchResponseSchema = Schema.Struct({
  '@context': Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
    }),
  ),
  '@type': Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The schema type of top-level JSON-LD object, e.g. ItemList.',
    }),
  ),
  itemListElement: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'The item list of search results.' }),
  ),
})
  .annotate({
    description:
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  })
  .annotate({ identifier: 'SearchResponse' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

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
