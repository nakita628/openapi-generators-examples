import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/groundhogs',
    sValidator(
      'query',
      z.object({
        country: z
          .string()
          .meta({ examples: ['Canada or USA'] })
          .exactOptional(),
        isGroundhog: z.enum(['1', '0', 'true', 'false']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/groundhogs/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/predictions',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1886),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
