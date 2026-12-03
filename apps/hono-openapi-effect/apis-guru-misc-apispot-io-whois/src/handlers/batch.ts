import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

export const batchHandler = new Hono()
  .get(
    '/batch',
    describeRoute({
      description: 'Get your batches',
      operationId: 'getBatches',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ArrayOfBatchSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchSchema)) },
          },
          description: 'OK',
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['foo.com', 'foo.net', 'foo.io']],
          }),
          operation: Schema.Literals(['whois', 'check']),
          options: Schema.optionalKey(
            Schema.Struct({
              format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BatchSchema)) },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/:id',
    describeRoute({
      description: 'Delete batch',
      operationId: 'deleteBatch',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
