import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const jobsHandler = new Hono()
  .get(
    '/jobs/db_clock',
    describeRoute({
      summary: 'get db clock',
      operationId: 'getDbClock',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the timestamp of the db that can be used to compute the drift',
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/completed/count_by_tag',
    describeRoute({
      summary: 'Count jobs by tag',
      operationId: 'countJobsByTag',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Job counts by tag',
          content: {
            'application/json': {
              schema: resolver(type(type({ tag: 'string', count: 'number.integer' })).array()),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'horizon_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'workspace_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
