import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exportHandler = new Hono().get(
  '/export',
  sValidator(
    'query',
    z.object({
      serviceIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
