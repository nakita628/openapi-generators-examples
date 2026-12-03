import { type } from 'arktype'

export const SearchResponseSchema = type({
  '@context?': type('unknown').describe(
    'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
  ),
  '@type?': type('unknown').describe('The schema type of top-level JSON-LD object, e.g. ItemList.'),
  'itemListElement?': type('unknown[]').describe('The item list of search results.'),
}).describe(
  'Response message includes the context and a list of matching results which contain the detail of associated entities.',
)

export type SearchResponse = typeof SearchResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')
