import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

export const batchHandler = new Hono()
  .get(
    '/batch',
    describeRoute({
      description: 'Get your batches',
      operationId: 'getBatches',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ArrayOfBatchSchema) } },
          description: 'OK',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/batch',
    describeRoute({
      description:
        'Create batch. Batch is then being processed until all provided items have been completed. At any time it can be `get` to provide current status with results optionally.',
      operationId: 'createBatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchSchema) } },
          description: 'OK',
        },
      },
    }),
    validator(
      'json',
      v.object({
        domains: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        ),
        operation: v.picklist(['whois', 'check']),
        options: v.optional(
          v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/:id',
    describeRoute({
      description: 'Get batch',
      operationId: 'getBatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchSchema) } },
          description: 'OK',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/:id',
    describeRoute({
      description: 'Delete batch',
      operationId: 'deleteBatch',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
