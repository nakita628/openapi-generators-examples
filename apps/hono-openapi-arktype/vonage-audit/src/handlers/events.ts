import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuditEventSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  ErrorForbiddenSchema,
  ErrorNotFoundSchema,
  ErrorUnauthorizedSchema,
  EventTypesSchema,
  NoContentSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description:
        'Get a series of audit events describing changes made to your Vonage API account over time.\n',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuditRespSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorUnauthorizedSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve audit events',
    }),
    validator(
      'query',
      type({
        'event_type?': EventTypesSchema,
        'date_from?': 'string',
        'date_to?': 'string',
        'search_text?': 'string',
        'page?': 'string',
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/events',
    describeRoute({
      description: 'Get audit event types.\n',
      operationId: 'getEventsOptions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuditEventTypesRespSchema) } },
          description: 'OK',
        },
        '204': {
          content: { 'application/json': { schema: resolver(NoContentSchema) } },
          description: 'No Content',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorUnauthorizedSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve audit event types',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:id',
    describeRoute({
      description: 'Get the specified audit event.\n',
      operationId: 'getEvent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuditEventSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorUnauthorizedSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve individual audit event',
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
