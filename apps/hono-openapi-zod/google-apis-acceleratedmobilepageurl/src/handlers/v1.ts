import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BatchGetAmpUrlsRequestSchema, BatchGetAmpUrlsResponseSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/ampUrls:batchGet',
  describeRoute({
    description:
      'Returns AMP URL(s) and equivalent [AMP Cache URL(s)](/amp/cache/overview#amp-cache-url-format).',
    operationId: 'acceleratedmobilepageurl.ampUrls.batchGet',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BatchGetAmpUrlsResponseSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['ampUrls'],
  }),
  validator(
    'query',
    z.object({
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
    }),
  ),
  validator('json', BatchGetAmpUrlsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
