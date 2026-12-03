import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
