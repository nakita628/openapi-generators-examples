import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ActionSchema } from '../components'

export const chunkedBatchHandler = new Hono().get(
  '/chunkedBatch',
  sValidator(
    'query',
    z.object({
      indexName: z.string(),
      objects: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
      action: ActionSchema.exactOptional(),
      waitForTasks: z.stringbool().exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
