import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sequenceHandler = new Hono()
  .get('/sequence/service-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/sequence/:id',
    sValidator('param', z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ range: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sequence/:id/metadata',
    sValidator('param', z.object({ id: z.string().default('6681ac2f62509cfc220d78751b8dc524') })),
    (c) => { throw new Error('Not implemented') },
  )
