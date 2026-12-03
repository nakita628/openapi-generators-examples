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

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  describeRoute({
    tags: ['Collections'],
    summary: 'Move a collection',
    description:
      'Move a collection to a new position in the sidebar. Collections are ordered using a fractional index; provide the new index to reposition the collection relative to its siblings.',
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
                data: z
                  .object({
                    index: z
                      .string()
                      .meta({ description: 'The fractional index the collection was moved to.' })
                      .exactOptional(),
                  })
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
    operationId: 'collectionsMove',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
      index: z
        .string()
        .meta({
          description:
            'The fractional index to move the collection to, used for ordering in the sidebar.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
