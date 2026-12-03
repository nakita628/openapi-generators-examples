import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesInfoHandler = new Hono().get(
  '/files.info',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      file: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
