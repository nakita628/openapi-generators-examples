import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pb: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tunnelauth',
    sValidator(
      'query',
      z.object({
        op: z.string().exactOptional(),
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        name: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
