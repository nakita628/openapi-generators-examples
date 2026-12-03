import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          event_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                ),
              ),
            ]),
            v.description('Event the attempt is associated with'),
          ),
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Attempt ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
