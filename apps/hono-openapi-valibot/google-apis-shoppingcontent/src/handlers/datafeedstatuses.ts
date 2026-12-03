import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DatafeedstatusesCustomBatchRequestSchema,
  DatafeedstatusesCustomBatchResponseSchema,
} from '../components'

export const datafeedstatusesHandler = new Hono().post(
  '/datafeedstatuses/batch',
  describeRoute({
    description: 'Gets multiple Merchant Center datafeed statuses in a single request.',
    operationId: 'content.datafeedstatuses.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(DatafeedstatusesCustomBatchResponseSchema) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/content'],
        Oauth2c: ['https://www.googleapis.com/auth/content'],
      },
    ],
    tags: ['datafeedstatuses'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', DatafeedstatusesCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
