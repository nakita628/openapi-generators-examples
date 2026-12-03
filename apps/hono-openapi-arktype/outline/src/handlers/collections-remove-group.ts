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

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  describeRoute({
    tags: ['Collections'],
    summary: 'Remove a collection group',
    description:
      'This method allows you to revoke all members in a group access to a collection. Note that members of the group may still retain access through other groups or individual memberships.',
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
    operationId: 'collectionsRemoveGroup',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the collection'),
      groupId: 'string.uuid',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
