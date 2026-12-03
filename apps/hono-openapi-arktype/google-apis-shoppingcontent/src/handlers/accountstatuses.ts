import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountstatusesCustomBatchRequestSchema,
  AccountstatusesCustomBatchResponseSchema,
} from '../components'

export const accountstatusesHandler = new Hono().post(
  '/accountstatuses/batch',
  describeRoute({
    description: 'Retrieves multiple Merchant Center account statuses in a single request.',
    operationId: 'content.accountstatuses.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(AccountstatusesCustomBatchResponseSchema) },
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
    tags: ['accountstatuses'],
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
  validator('json', AccountstatusesCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
