import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const allocationHandler = new Hono().get(
  '/allocation',
  sValidator(
    'query',
    z.object({
      window: z.string(),
      aggregate: z.string().exactOptional(),
      step: z.string().exactOptional(),
      accumulate: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
