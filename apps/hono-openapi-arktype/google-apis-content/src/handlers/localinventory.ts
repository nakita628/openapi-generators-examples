import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LocalinventoryCustomBatchRequestSchema,
  LocalinventoryCustomBatchResponseSchema,
} from '../components'

export const localinventoryHandler = new Hono().post(
  '/localinventory/batch',
  describeRoute({
    description: 'Updates local inventory for multiple products or stores in a single request.',
    operationId: 'content.localinventory.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(LocalinventoryCustomBatchResponseSchema) },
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
    tags: ['localinventory'],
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
  validator('json', LocalinventoryCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
