import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const sharesRevokeHandler = new Hono().post(
  '/shares.revoke',
  describeRoute({
    tags: ['Shares'],
    summary: 'Revoke a share',
    description:
      'Makes the share link inactive so that it can no longer be used to access the document.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'sharesRevoke',
  }),
  validator('json', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
