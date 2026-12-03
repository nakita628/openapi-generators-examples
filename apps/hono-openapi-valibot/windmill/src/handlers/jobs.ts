import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
          content: { 'application/json': { schema: resolver(v.pipe(v.number(), v.integer())) } },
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
              schema: resolver(
                v.array(v.object({ tag: v.string(), count: v.pipe(v.number(), v.integer()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          horizon_secs: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          workspace_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
