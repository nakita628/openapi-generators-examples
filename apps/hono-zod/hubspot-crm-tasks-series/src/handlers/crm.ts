import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StartTaskSeriesBodySchema, UpdateTaskSeriesBodySchema } from '../components'

export const crmHandler = new Hono()
  .post('/crm/task-series/2026-09', sValidator('json', StartTaskSeriesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', UpdateTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
