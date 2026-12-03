import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CustomAppSchema } from '../components'

export const playcustomappHandler = new Hono().post(
  '/playcustomapp/v1/accounts/:account/customApps',
  describeRoute({
    description: 'Creates a new custom app.',
    operationId: 'playcustomapp.accounts.customApps.create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CustomAppSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
        Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
      },
    ],
    tags: ['accounts'],
  }),
  validator('param', type({ account: 'string' })),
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
  (c) => { throw new Error('Not implemented') },
)
