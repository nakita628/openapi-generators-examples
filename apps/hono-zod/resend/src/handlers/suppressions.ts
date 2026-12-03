import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateSuppressionOptionsSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchRemoveSuppressionsOptionsSchema,
} from '../components'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    sValidator(
      'query',
      z.object({
        origin: z.enum(['bounce', 'complaint', 'manual']).exactOptional(),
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
  .post('/suppressions', sValidator('json', CreateSuppressionOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/suppressions/batch/add', sValidator('json', BatchAddSuppressionsOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/suppressions/batch/remove',
    sValidator('json', BatchRemoveSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    sValidator('param', z.object({ suppression: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    sValidator('param', z.object({ suppression: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
