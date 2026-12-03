import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  describeRoute({
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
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
    operationId: 'commentsDelete',
  }),
  validator('json', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
