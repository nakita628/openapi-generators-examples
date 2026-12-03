import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiErrorResponseSchema, EventResponseSchema, EventsListSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description:
        'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
      operationId: 'list_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventsListSchema) } },
          description: 'Paginated list of event records and the next token',
        },
      },
      summary: 'List Events',
      tags: ['Events'],
    }),
    validator(
      'query',
      type({
        'source_servicename?': 'string',
        'source_hostid?': 'string',
        'event_type?': type('string').and(/^[a-z0-9-_.*]+$/),
        'resource_type?': 'string',
        'resource_id?': 'string',
        'level?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    describeRoute({
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      operationId: 'delete_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'List of deleted event IDs',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Delete Events',
      tags: ['Events'],
    }),
    validator('query', type({ 'before?': 'string', 'since?': 'string', 'level?': 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    describeRoute({
      description: 'Lookup an event by its event ID',
      operationId: 'get_event',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventResponseSchema) } },
          description: 'Single event record',
        },
      },
      summary: 'Get Event',
      tags: ['Events'],
    }),
    validator('param', type({ eventId: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    describeRoute({
      description: 'Delete an event by its event ID',
      operationId: 'delete_event',
      responses: { '200': { description: 'Delete success' } },
      summary: 'Delete Event',
      tags: ['Events'],
    }),
    validator('param', type({ eventId: 'string' })),
    validator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
