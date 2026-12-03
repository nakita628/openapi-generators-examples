import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: type('string.uuid').describe('Unique identifier for the access request.'),
      'permission?': type("'read' | 'read_write' | 'admin'").describe(
        'The permission to grant the requesting user.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
