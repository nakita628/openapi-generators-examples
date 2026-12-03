import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsRemoveReactionHandler = new Hono().post(
  '/comments.remove_reaction',
  describeRoute({
    tags: ['Comments'],
    summary: 'Remove a reaction from a comment',
    description:
      'Remove an emoji reaction that the authenticated user previously added to a comment.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsRemoveReaction',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
      emoji: z
        .string()
        .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
