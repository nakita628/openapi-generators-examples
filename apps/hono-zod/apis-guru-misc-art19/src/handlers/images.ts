import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imagesHandler = new Hono()
  .get(
    '/images',
    sValidator(
      'query',
      z.object({
        'ids[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/images/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
