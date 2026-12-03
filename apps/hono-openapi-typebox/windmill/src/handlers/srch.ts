import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JobSearchHitSchema, LogSearchHitSchema } from '../components'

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

export const srchHandler = new Hono()
  .get(
    '/srch/w/:workspace/index/search/job',
    describeRoute({
      summary: 'Search through jobs with a string query',
      operationId: 'searchJobsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    query_parse_errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "a list of the terms that couldn't be parsed (and thus ignored)",
                      }),
                    ),
                    hits: Type.Optional(
                      Type.Array(JobSearchHitSchema, {
                        description: 'the jobs that matched the query',
                      }),
                    ),
                    hit_count: Type.Optional(
                      Type.Number({ description: 'how many jobs matched in total' }),
                    ),
                    index_metadata: Type.Optional(
                      Type.Object(
                        {
                          indexed_until: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Datetime of the most recently indexed job',
                            }),
                          ),
                          lost_lock_ownership: Type.Optional(
                            Type.Boolean({
                              description: 'Is the current indexer service being replaced',
                            }),
                          ),
                          max_index_time_window_secs: Type.Optional(
                            Type.Number({
                              description: 'Maximum time window in seconds for indexing',
                            }),
                          ),
                        },
                        { description: 'Metadata about the index current state' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search_query: Type.String(),
          pagination_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/service_logs',
    describeRoute({
      summary: 'Search through service logs with a string query',
      operationId: 'searchLogsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    query_parse_errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "a list of the terms that couldn't be parsed (and thus ignored)",
                      }),
                    ),
                    hits: Type.Optional(
                      Type.Array(LogSearchHitSchema, {
                        description: 'the log lines that matched the query, newest first',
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search_query: Type.String(),
          mode: Type.String(),
          worker_group: Type.Optional(Type.String()),
          hostname: Type.String(),
          min_ts: Type.Optional(Type.String({ format: 'date-time' })),
          max_ts: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/count_service_logs',
    describeRoute({
      summary: 'Search and count the log line hits on every provided host',
      operationId: 'countSearchLogsIndex',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'search results',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    query_parse_errors: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "a list of the terms that couldn't be parsed (and thus ignored)",
                      }),
                    ),
                    count_per_host: Type.Optional(
                      Type.Object(
                        {},
                        { description: 'count of log lines that matched the query per hostname' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search_query: Type.String(),
          min_ts: Type.Optional(Type.String({ format: 'date-time' })),
          max_ts: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/storage/disk',
    describeRoute({
      summary: 'Get index disk storage sizes from the indexer.',
      operationId: 'getIndexDiskStorageSizes',
      tags: ['indexSearch'],
      responses: {
        '200': {
          description: 'disk storage sizes for each index',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_index_disk_size_bytes: Type.Optional(
                      Type.Union([Type.Integer(), Type.Null()]),
                    ),
                    log_index_disk_size_bytes: Type.Optional(
                      Type.Union([Type.Integer(), Type.Null()]),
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
