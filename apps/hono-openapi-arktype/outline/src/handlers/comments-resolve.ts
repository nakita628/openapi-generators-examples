import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CommentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  describeRoute({
    tags: ['Comments'],
    summary: 'Resolve a comment',
    description:
      'Mark a comment thread as resolved. Resolved comments are hidden from the document by default and indicate that the discussion has been dealt with.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsResolve',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the comment.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
