import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ActionSchema, BatchResponseSchema, IndexNotFoundResponse } from '../components'

export const chunkedBatchHandler = new Hono().get(
  '/chunkedBatch',
  describeRoute({
    tags: ['search'],
    operationId: 'chunkedBatch',
    summary: 'Replace all records in an index',
    description:
      'Helper: Chunks the given `objects` list in subset of 1000 elements max in order to make it fit in `batch` requests.\n',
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
      objects: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.object({})),
      ),
      action: v.optional(ActionSchema),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
