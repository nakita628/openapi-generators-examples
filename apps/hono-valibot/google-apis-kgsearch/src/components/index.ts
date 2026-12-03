import * as v from 'valibot'

export const SearchResponseSchema = v.pipe(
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
      itemListElement: v.pipe(v.array(v.any()), v.description('The item list of search results.')),
    }),
  ),
  v.description(
    'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  ),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()
