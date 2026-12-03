import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateTopicOptionsSchema, UpdateTopicOptionsSchema } from '../components'

export const topicsHandler = new Hono()
  .get(
    '/topics',
    sValidator(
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
  .post('/topics', sValidator('json', CreateTopicOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/topics/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/topics/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/topics/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateTopicOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
