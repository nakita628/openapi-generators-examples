import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EventSchema,
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  ListEventsResponseSchema,
  UpdateEventRequestSchema,
  UpdateEventResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'events/list',
      tags: ['Events'],
      summary: 'Retrieve a list of events',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListEventsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    describeRoute({
      operationId: 'events/create',
      tags: ['Events'],
      summary: 'Create an event',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateEventResponseSchema) } },
        },
      },
    }),
    validator('json', CreateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/send',
    describeRoute({
      operationId: 'events/send',
      tags: ['Events'],
      summary: 'Send an event',
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(SendEventResponseSchema) } },
        },
      },
    }),
    validator('json', SendEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/get',
      tags: ['Events'],
      summary: 'Retrieve a single event',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
      },
    }),
    validator('param', type({ identifier: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/remove',
      tags: ['Events'],
      summary: 'Delete an event',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemoveEventResponseSchema) } },
        },
      },
    }),
    validator('param', type({ identifier: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    describeRoute({
      operationId: 'events/update',
      tags: ['Events'],
      summary: 'Update an event',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateEventResponseSchema) } },
        },
      },
    }),
    validator('param', type({ identifier: 'string' })),
    validator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
