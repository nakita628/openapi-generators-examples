import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        source_servicename: z.string().exactOptional(),
        source_hostid: z.string().exactOptional(),
        event_type: z
          .string()
          .regex(/^[a-z0-9-_.*]+$/)
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        level: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    describeRoute({
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      operationId: 'delete_events',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
      z.object({
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        level: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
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
    validator('param', z.object({ eventId: z.string() })),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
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
    validator('param', z.object({ eventId: z.string() })),
    validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
