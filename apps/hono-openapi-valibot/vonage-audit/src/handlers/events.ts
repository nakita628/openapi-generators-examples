import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        event_type: v.optional(EventTypesSchema),
        date_from: v.optional(v.string()),
        date_to: v.optional(v.string()),
        search_text: v.optional(v.string()),
        page: v.optional(v.string()),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
