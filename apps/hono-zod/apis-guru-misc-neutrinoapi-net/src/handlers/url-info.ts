import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const urlInfoHandler = new Hono().get(
  '/url-info',
  sValidator(
    'query',
    z.object({
      url: z.string(),
      'fetch-content': z.stringbool().default(false).exactOptional(),
      'ignore-certificate-errors': z.stringbool().default(false).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(60)
        .exactOptional(),
      retry: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
