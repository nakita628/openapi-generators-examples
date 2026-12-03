import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          origin: v.picklist(['bounce', 'complaint', 'manual']),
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
  .post('/suppressions', sValidator('json', CreateSuppressionOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/suppressions/batch/add', sValidator('json', BatchAddSuppressionsOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/suppressions/batch/remove',
    sValidator('json', BatchRemoveSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    sValidator('param', v.object({ suppression: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    sValidator('param', v.object({ suppression: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
