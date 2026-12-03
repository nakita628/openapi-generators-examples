import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type(BatchResponseSchema).array()) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'action?': ActionSchema,
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
