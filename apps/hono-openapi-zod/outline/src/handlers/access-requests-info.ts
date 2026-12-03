import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessRequestSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  describeRoute({
    tags: ['AccessRequests'],
    summary: 'Retrieve an access request',
    description:
      "Retrieve information about an access request by `id`, or the current user's pending request for a document by `documentId`. At least one of these parameters must be provided.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: AccessRequestSchema.exactOptional(),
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
    operationId: 'accessRequestsInfo',
  }),
  validator(
    'json',
    z.object({
      id: z
        .uuid()
        .meta({ description: 'Unique identifier for the access request.' })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Identifier for the document to find a pending request for the current user.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
