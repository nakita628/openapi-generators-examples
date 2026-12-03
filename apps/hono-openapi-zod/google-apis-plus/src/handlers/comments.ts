import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ commentId: z.string() })),
  validator(
    'query',
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
