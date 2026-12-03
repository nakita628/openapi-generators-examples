import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  EventSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const eventsListHandler = new Hono().post(
  '/events.list',
  describeRoute({
    tags: ['Events'],
    summary: 'List all events',
    description: 'Events are an audit trail of important events that happen in the knowledge base.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': type(EventSchema).array(), 'pagination?': PaginationSchema }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'eventsList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'name?': type('string').describe(
          'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
        ),
        'actorId?': type('string.uuid').describe('Filter to events performed by the selected user'),
        'documentId?': type('string.uuid').describe(
          'Filter to events performed in the selected document',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to events performed in the selected collection',
        ),
        'auditLog?': type('boolean').describe(
          'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
