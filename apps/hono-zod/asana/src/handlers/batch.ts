import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BatchRequestSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['body', 'headers', 'status_code'])),
        )
        .exactOptional(),
    }),
  ),
  sValidator('json', z.object({ data: BatchRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
