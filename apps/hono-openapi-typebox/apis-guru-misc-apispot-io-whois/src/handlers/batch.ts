import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const batchHandler = new Hono()
  .get(
    '/batch',
    describeRoute({
      description: 'Get your batches',
      operationId: 'getBatches',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArrayOfBatchSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
          description: 'OK',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          domains: Type.Array(Type.String(), { examples: [['foo.com', 'foo.net', 'foo.io']] }),
          operation: Type.Union([Type.Literal('whois'), Type.Literal('check')]),
          options: Type.Optional(
            Type.Object({
              format: Type.Optional(
                Type.Union([Type.Literal('raw'), Type.Literal('formatted'), Type.Literal('json')]),
              ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BatchSchema)) } },
          description: 'OK',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/:id',
    describeRoute({
      description: 'Delete batch',
      operationId: 'deleteBatch',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
