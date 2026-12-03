import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PoolSchema } from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        order_by: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/pools', sValidator('json', PoolSchema), (c) => { throw new Error('Not implemented') })
  .get('/pools/:pool_name', sValidator('param', v.object({ pool_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/pools/:pool_name', sValidator('param', v.object({ pool_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/pools/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          update_mask: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
