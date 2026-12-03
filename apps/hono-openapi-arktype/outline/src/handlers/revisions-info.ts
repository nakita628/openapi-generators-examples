import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RevisionDetailSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const revisionsInfoHandler = new Hono().post(
  '/revisions.info',
  describeRoute({
    tags: ['Revisions'],
    summary: 'Retrieve a revision',
    description:
      'A revision is a snapshot of a document at a specific point in time. This endpoint allows you to retrieve a specific version of a document by its unique identifier.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(type({ 'data?': RevisionDetailSchema })) },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'revisionsInfo',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the revision.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
