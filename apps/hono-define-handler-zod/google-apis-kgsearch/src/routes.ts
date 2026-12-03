import { defineHandler } from 'hono/factory'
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

export const getV1EntitiesSearchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    indent: z.stringbool().exactOptional(),
    languages: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.stringbool().exactOptional(),
    query: z.string().exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SearchResponseSchema,
})
