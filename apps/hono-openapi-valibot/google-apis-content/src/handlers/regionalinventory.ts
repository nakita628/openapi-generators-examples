import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RegionalinventoryCustomBatchRequestSchema,
  RegionalinventoryCustomBatchResponseSchema,
} from '../components'

export const regionalinventoryHandler = new Hono().post(
  '/regionalinventory/batch',
  describeRoute({
    description: 'Updates regional inventory for multiple products or regions in a single request.',
    operationId: 'content.regionalinventory.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(RegionalinventoryCustomBatchResponseSchema) },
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
    tags: ['regionalinventory'],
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
  validator('json', RegionalinventoryCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
