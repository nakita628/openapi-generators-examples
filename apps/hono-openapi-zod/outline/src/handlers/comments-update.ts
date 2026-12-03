import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommentSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsUpdateHandler = new Hono().post(
  '/comments.update',
  describeRoute({
    tags: ['Comments'],
    summary: 'Update a comment',
    description: 'Update a comment, either `data` or `text` is required.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: CommentSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsUpdate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid(),
      data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
      text: z
        .string()
        .max(10000)
        .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
