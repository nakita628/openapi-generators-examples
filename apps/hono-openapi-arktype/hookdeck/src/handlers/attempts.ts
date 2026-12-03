import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'event_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Event ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Event the attempt is associated with'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'created_at'[]").and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort key(s)'),
        'dir?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'asc' | 'desc'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort direction(s)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 255')
          .describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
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
    validator('param', type({ id: type('string').describe('Attempt ID') })),
    (c) => { throw new Error('Not implemented') },
  )
