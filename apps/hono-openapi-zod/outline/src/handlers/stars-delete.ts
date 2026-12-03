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

export const starsDeleteHandler = new Hono().post(
  '/stars.delete',
  describeRoute({
    tags: ['Stars'],
    summary: 'Delete a star',
    description:
      "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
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
    operationId: 'starsDelete',
  }),
  validator('json', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
