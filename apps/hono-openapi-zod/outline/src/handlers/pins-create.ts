import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PolicySchema,
  PinSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  describeRoute({
    tags: ['Pins'],
    summary: 'Pin a document',
    description:
      'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'pinsCreate',
  }),
  validator(
    'json',
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        }),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        })
        .exactOptional(),
      index: z
        .string()
        .meta({ description: 'An optional fractional index to control the position of the pin.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
