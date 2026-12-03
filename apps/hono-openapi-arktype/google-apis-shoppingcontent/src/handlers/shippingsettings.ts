import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ShippingsettingsCustomBatchRequestSchema,
  ShippingsettingsCustomBatchResponseSchema,
} from '../components'

export const shippingsettingsHandler = new Hono().post(
  '/shippingsettings/batch',
  describeRoute({
    description:
      'Retrieves and updates the shipping settings of multiple accounts in a single request.',
    operationId: 'content.shippingsettings.custombatch',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ShippingsettingsCustomBatchResponseSchema) },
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
    tags: ['shippingsettings'],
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  validator('json', ShippingsettingsCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
