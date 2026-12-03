import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EventSchema,
  EventIncludeSchema,
  EventListSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'event_list_events_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Event List',
      tags: ['events'],
    }),
    validator(
      'query',
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        deleted: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return events marked as deleted?' })
          .exactOptional(),
        before: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        require_bills: z
          .stringbool()
          .default(false)
          .meta({ description: 'Limit results to events with associated bills.' })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    describeRoute({
      description: 'Get details on a single event by ID.',
      operationId: 'event_detail_events__event_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Event Detail',
      tags: ['events'],
    }),
    validator('param', z.object({ event_id: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
