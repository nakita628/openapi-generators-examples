import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateTopicOptionsSchema, UpdateTopicOptionsSchema } from '../components'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    sValidator(
      'query',
      v.partial(
        v.object({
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
  .post('/topics', sValidator('json', CreateTopicOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/topics/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/topics/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/topics/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
