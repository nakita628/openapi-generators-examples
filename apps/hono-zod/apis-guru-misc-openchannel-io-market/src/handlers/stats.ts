import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    sValidator('param', z.object({ field: z.string() })),
    sValidator(
      'query',
      z.object({
        appId: z.string(),
        userId: z.string().exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/series/:period/:fields',
    sValidator('param', z.object({ period: z.enum(['day', 'month']), fields: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    sValidator(
      'query',
      z.object({
        fields: z.string(),
        query: z.string().exactOptional(),
        start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
