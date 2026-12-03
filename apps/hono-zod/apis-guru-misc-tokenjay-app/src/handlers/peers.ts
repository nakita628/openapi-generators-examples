import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const peersHandler = new Hono().get(
  '/peers/list',
  sValidator(
    'query',
    z.object({
      unreachable: z.stringbool().default(false).exactOptional(),
      closedApi: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
