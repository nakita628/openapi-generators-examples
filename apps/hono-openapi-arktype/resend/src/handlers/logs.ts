import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ log_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
