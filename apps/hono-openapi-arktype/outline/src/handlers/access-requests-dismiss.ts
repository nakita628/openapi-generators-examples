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

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  describeRoute({
    tags: ['AccessRequests'],
    summary: 'Dismiss an access request',
    description:
      'Dismiss a pending access request without granting the requesting user access to the document.',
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
    operationId: 'accessRequestsDismiss',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the access request.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
