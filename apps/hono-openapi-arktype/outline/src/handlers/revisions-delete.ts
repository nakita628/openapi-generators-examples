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

export const revisionsDeleteHandler = new Hono().post(
  '/revisions.delete',
  describeRoute({
    tags: ['Revisions'],
    summary: 'Delete a revision',
    description:
      'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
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
    operationId: 'revisionsDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the revision.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
