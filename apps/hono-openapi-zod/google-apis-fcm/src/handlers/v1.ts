import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ parent: z.string() })),
  validator(
    'query',
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  validator('json', SendMessageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
