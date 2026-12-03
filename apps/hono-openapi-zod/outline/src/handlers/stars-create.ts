import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StarSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  describeRoute({
    tags: ['Stars'],
    summary: 'Create a star',
    description:
      'Stars a document or collection so it appears in the users sidebar. One of either `documentId` or `collectionId` must be provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: StarSchema.exactOptional(),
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
    operationId: 'starsCreate',
  }),
  validator(
    'json',
    z.object({
      documentId: z
        .string()
        .meta({
          description:
            'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        })
        .exactOptional(),
      collectionId: z.uuid().exactOptional(),
      index: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
