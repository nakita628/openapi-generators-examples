import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BatchResponseSchema, IndexNotFoundResponse } from '../components'

export const partialUpdateObjectsHandler = new Hono().post(
  '/partialUpdateObjects',
  describeRoute({
    tags: ['search'],
    operationId: 'partialUpdateObjects',
    summary:
      'Replaces object content of all the given objects according to their respective `objectID` field',
    description:
      'Helper: Replaces object content of all the given objects according to their respective `objectID` field. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(z.array(BatchResponseSchema)) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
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
