import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LogSchema, ListLogsResponseSchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    describeRoute({
      operationId: 'logs/list',
      tags: ['Logs'],
      summary: 'Retrieve a list of logs',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListLogsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:log_id',
    describeRoute({
      operationId: 'logs/get',
      tags: ['Logs'],
      summary: 'Retrieve a single log',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LogSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        log_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
