import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BatchResponseSchema, IndexNotFoundResponse } from '../components'

export const deleteObjectsHandler = new Hono().post(
  '/deleteObjects',
  describeRoute({
    tags: ['search'],
    operationId: 'deleteObjects',
    summary: 'Deletes every records for the given objectIDs',
    description:
      'Helper: Deletes every records for the given objectIDs. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objectIDs each.\n',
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
