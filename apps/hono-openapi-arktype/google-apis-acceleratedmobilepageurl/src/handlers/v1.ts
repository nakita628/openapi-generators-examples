import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  validator('json', BatchGetAmpUrlsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
