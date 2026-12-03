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

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  describeRoute({
    tags: ['AccessRequests'],
    summary: 'Approve an access request',
    description:
      'Approve a pending access request, granting the requesting user a membership on the document with the specified permission.',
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
    operationId: 'accessRequestsApprove',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
      permission: z
        .enum(['read', 'read_write', 'admin'])
        .default('read')
        .meta({ description: 'The permission to grant the requesting user.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
