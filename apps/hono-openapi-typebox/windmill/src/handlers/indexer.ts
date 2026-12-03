import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    describeRoute({
      summary: 'Clear an index and restart the indexer.',
      operationId: 'clearIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'idx to be deleted and indexer restarting',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idx_name: Type.Union([Type.Literal('JobIndex'), Type.Literal('ServiceLogIndex')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexer/storage',
    describeRoute({
      summary: 'Get index storage sizes (disk and S3).',
      operationId: 'getIndexStorageSizes',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'storage sizes for each index',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_index: Type.Optional(
                      Type.Object({
                        disk_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        s3_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      }),
                    ),
                    service_log_index: Type.Optional(
                      Type.Object({
                        disk_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        s3_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexer/status',
    describeRoute({
      summary: 'Get indexer status including liveness and storage sizes.',
      operationId: 'getIndexerStatus',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'indexer status for each index',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_indexer: Type.Optional(
                      Type.Object({
                        is_alive: Type.Optional(Type.Boolean()),
                        state: Type.Optional(
                          Type.Union([
                            Type.Literal('running'),
                            Type.Literal('stale'),
                            Type.Literal('never_started'),
                          ]),
                        ),
                        last_locked_at: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                        owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        storage: Type.Optional(
                          Type.Object({
                            disk_size_bytes: Type.Optional(
                              Type.Union([Type.Integer(), Type.Null()]),
                            ),
                            s3_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          }),
                        ),
                      }),
                    ),
                    log_indexer: Type.Optional(
                      Type.Object({
                        is_alive: Type.Optional(Type.Boolean()),
                        state: Type.Optional(
                          Type.Union([
                            Type.Literal('running'),
                            Type.Literal('stale'),
                            Type.Literal('never_started'),
                          ]),
                        ),
                        last_locked_at: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                        owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        storage: Type.Optional(
                          Type.Object({
                            disk_size_bytes: Type.Optional(
                              Type.Union([Type.Integer(), Type.Null()]),
                            ),
                            s3_size_bytes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
