import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteObjectsHandler = new Hono().post(
  '/deleteObjects',
  sValidator(
    'query',
    z.object({
      indexName: z.string(),
      objectIDs: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      waitForTasks: z.stringbool().exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      requestOptions: z.object({}).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
