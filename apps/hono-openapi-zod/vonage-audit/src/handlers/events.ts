import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        event_type: EventTypesSchema.exactOptional(),
        date_from: z.string().exactOptional(),
        date_to: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        page: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
