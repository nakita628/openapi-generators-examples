import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('json', RegionalinventoryCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
