import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SearchResponseSchema = type({
  '@context?': type('unknown').describe(
    'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
  ),
  '@type?': type('unknown').describe('The schema type of top-level JSON-LD object, e.g. ItemList.'),
  'itemListElement?': type('unknown[]').describe('The item list of search results.'),
})
  .describe(
    'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  )
  .configure({ ref: 'SearchResponse' })

export type SearchResponse = typeof SearchResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
