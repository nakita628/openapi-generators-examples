import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessTokensHandler = new Hono()
  .get(
    '/access-tokens/:accessTokens',
    sValidator('param', z.object({ accessTokens: z.string() })),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-tokens/:accessTokens/invalidate',
    sValidator('param', z.object({ accessTokens: z.string() })),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
