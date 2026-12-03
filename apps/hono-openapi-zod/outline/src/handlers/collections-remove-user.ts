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

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  describeRoute({
    tags: ['Collections'],
    summary: 'Remove a collection user',
    description: 'This method allows you to remove a user from the specified collection.',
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
    operationId: 'collectionsRemoveUser',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user to remove from the collection' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
