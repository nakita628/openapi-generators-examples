import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ log_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
