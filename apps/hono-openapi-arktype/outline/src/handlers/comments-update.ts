import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: 'string.uuid',
      'data?': type({}).describe('The body of the comment.'),
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The body of the comment in markdown.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
