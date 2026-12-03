import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'origin?': "'bounce' | 'complaint' | 'manual'",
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
  .post('/suppressions', sValidator('json', CreateSuppressionOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/suppressions/batch/add', sValidator('json', BatchAddSuppressionsOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/suppressions/batch/remove',
    sValidator('json', BatchRemoveSuppressionsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    sValidator('param', type({ suppression: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    sValidator('param', type({ suppression: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
