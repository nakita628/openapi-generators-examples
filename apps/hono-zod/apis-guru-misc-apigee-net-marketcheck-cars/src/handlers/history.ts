import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    sValidator('param', z.object({ vrm: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/car/:vin',
    sValidator('param', z.object({ vin: z.string().min(10) })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        include_duplicates: z.stringbool().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
