import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SearchResponseSchema = z
  .object({
    '@context': z
      .any()
      .meta({
        description:
          'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
      })
      .exactOptional(),
    '@type': z
      .any()
      .meta({ description: 'The schema type of top-level JSON-LD object, e.g. ItemList.' })
      .exactOptional(),
    itemListElement: z
      .array(z.any())
      .meta({ description: 'The item list of search results.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  })
  .meta({ ref: 'SearchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
