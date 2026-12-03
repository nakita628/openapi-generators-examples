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

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()
