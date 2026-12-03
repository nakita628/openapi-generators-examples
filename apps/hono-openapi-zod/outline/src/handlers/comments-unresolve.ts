import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsUnresolveHandler = new Hono().post(
  '/comments.unresolve',
  describeRoute({
    tags: ['Comments'],
    summary: 'Unresolve a comment',
    description:
      'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsUnresolve',
  }),
  validator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
