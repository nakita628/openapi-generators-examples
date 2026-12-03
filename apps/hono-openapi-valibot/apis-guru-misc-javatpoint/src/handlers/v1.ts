import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ parent: v.string() })),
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
  validator('json', SendMessageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
