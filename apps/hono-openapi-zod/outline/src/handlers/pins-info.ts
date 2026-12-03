import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PolicySchema,
  PinSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  describeRoute({
    tags: ['Pins'],
    summary: 'Retrieve a pin',
    description:
      'Retrieve the pin for a document, either within a collection or on the home screen.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: PinSchema.exactOptional(),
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
    operationId: 'pinsInfo',
  }),
  validator(
    'json',
    z.object({
      documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
