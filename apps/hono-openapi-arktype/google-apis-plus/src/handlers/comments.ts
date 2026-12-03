import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ commentId: 'string' })),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
