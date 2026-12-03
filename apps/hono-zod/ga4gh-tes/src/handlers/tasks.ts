import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TesStateSchema, TesTaskSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      z.object({
        name_prefix: z.string().exactOptional(),
        state: TesStateSchema.exactOptional(),
        tag_key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tag_value: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks', sValidator('json', TesTaskSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/:id:cancel', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
