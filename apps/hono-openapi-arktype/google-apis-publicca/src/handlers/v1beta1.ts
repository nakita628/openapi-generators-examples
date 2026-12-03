import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExternalAccountKeySchema } from '../components'

export const v1beta1Handler = new Hono().post(
  '/v1beta1/:parent/externalAccountKeys',
  describeRoute({
    description: 'Creates a new ExternalAccountKey bound to the project.',
    operationId: 'publicca.projects.locations.externalAccountKeys.create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ExternalAccountKeySchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['projects'],
  }),
  validator('param', type({ parent: 'string' })),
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
  validator('json', ExternalAccountKeySchema),
  (c) => { throw new Error('Not implemented') },
)
