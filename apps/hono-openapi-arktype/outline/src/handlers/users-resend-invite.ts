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

export const usersResendInviteHandler = new Hono().post(
  '/users.resendInvite',
  describeRoute({
    tags: ['Users'],
    summary: 'Resend a user invite',
    description:
      'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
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
    operationId: 'usersResendInvite',
  }),
  validator('json', type({ id: type('string.uuid').describe('Identifier for the invited user.') })),
  (c) => { throw new Error('Not implemented') },
)
