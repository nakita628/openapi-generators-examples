import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          content: { 'application/json': { schema: resolver(z.int()) } },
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
              schema: resolver(z.array(z.object({ tag: z.string(), count: z.int() }))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        horizon_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        workspace_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
