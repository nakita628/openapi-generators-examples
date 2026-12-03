import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MessageSchema, SendMessageRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/:parent/messages:send',
  describeRoute({
    description: 'Send a message to specified target (a registration token, topic or condition).',
    operationId: 'fcm.projects.messages.send',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(MessageSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/firebase.messaging'],
        Oauth2c: ['https://www.googleapis.com/auth/firebase.messaging'],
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
  validator('json', SendMessageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
