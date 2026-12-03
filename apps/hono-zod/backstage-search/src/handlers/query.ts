import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JsonObjectSchema } from '../components'

export const queryHandler = new Hono().get(
  '/query',
  sValidator(
    'query',
    z.object({
      term: z.string().default('').exactOptional(),
      filters: JsonObjectSchema.exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      pageCursor: z.string().exactOptional(),
      pageLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      unknown: z.record(z.string(), z.any()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
