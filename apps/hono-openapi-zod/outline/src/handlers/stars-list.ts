import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  DocumentSchema,
  StarSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsListHandler = new Hono().post(
  '/stars.list',
  describeRoute({
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .object({
                    stars: z.array(StarSchema).exactOptional(),
                    documents: z.array(DocumentSchema).exactOptional(),
                  })
                  .exactOptional(),
                pagination: PaginationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'starsList',
  }),
  validator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
