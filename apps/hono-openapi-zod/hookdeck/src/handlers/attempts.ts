import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  EventAttemptSchema,
  EventAttemptPaginatedResultSchema,
} from '../components'

export const attemptsHandler = new Hono()
  .get(
    '/attempts',
    describeRoute({
      operationId: 'getAttempts',
      summary: 'Get attempts',
      description: '',
      tags: ['Attempts'],
      responses: {
        '200': {
          description: 'List of attempts',
          content: { 'application/json': { schema: resolver(EventAttemptPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        event_id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event ID' })),
            ),
          ])
          .meta({ description: 'Event the attempt is associated with' })
          .exactOptional(),
        order_by: z
          .union([
            z.literal('created_at'),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('created_at')).length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attempts/:id',
    describeRoute({
      operationId: 'getAttempt',
      summary: 'Get a single attempt',
      description: '',
      tags: ['Attempts'],
      responses: {
        '200': {
          description: 'A single attempt',
          content: { 'application/json': { schema: resolver(EventAttemptSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Attempt ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
