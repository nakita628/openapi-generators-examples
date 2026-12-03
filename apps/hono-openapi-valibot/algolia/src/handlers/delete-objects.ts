import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(BatchResponseSchema)) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    v.object({
      indexName: v.string(),
      objectIDs: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      waitForTasks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      batchSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      requestOptions: v.optional(v.object({})),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
