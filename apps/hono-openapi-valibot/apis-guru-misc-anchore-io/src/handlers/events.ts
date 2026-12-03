import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        source_servicename: v.optional(v.string()),
        source_hostid: v.optional(v.string()),
        event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
        resource_type: v.optional(v.string()),
        resource_id: v.optional(v.string()),
        level: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    describeRoute({
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      operationId: 'delete_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
    validator(
      'query',
      v.partial(v.object({ before: v.string(), since: v.string(), level: v.string() })),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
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
    validator('param', v.object({ eventId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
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
    validator('param', v.object({ eventId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
