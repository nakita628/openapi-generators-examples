import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        '@context': v.pipe(
          v.any(),
          v.description(
            'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
          ),
        ),
        '@type': v.pipe(
          v.any(),
          v.description('The schema type of top-level JSON-LD object, e.g. ItemList.'),
        ),
        itemListElement: v.pipe(
          v.array(v.any()),
          v.description('The item list of search results.'),
        ),
      }),
    ),
    v.description(
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
    ),
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
