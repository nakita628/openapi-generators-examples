import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono().get(
  '/comments/:commentId',
  describeRoute({
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    operationId: 'plus.comments.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CommentSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/plus.login'],
        Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/plus.me'],
        Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
      },
    ],
    tags: ['comments'],
  }),
  validator('param', v.object({ commentId: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
