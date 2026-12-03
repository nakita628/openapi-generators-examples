import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/custompages', sValidator('json', CustomPageSchema), (c) => { throw new Error('Not implemented') })
  .get('/custompages/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custompages/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/custompages/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
