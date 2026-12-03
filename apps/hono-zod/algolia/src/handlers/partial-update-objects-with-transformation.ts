import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const partialUpdateObjectsWithTransformationHandler = new Hono().post(
  '/partialUpdateObjectsWithTransformation',
  sValidator(
    'query',
    z.object({
      indexName: z.string(),
      objects: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
      createIfNotExists: z.stringbool().default(false).exactOptional(),
      waitForTasks: z.stringbool().default(false).exactOptional(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1000)
        .exactOptional(),
      requestOptions: z.object({}).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
