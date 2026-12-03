import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ idx_name: "'JobIndex' | 'ServiceLogIndex'" })),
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
                type({
                  'job_index?': type({
                    'disk_size_bytes?': 'number.integer | null',
                    's3_size_bytes?': 'number.integer | null',
                  }),
                  'service_log_index?': type({
                    'disk_size_bytes?': 'number.integer | null',
                    's3_size_bytes?': 'number.integer | null',
                  }),
                }),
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
                type({
                  'job_indexer?': type({
                    'is_alive?': 'boolean',
                    'state?': "'running' | 'stale' | 'never_started'",
                    'last_locked_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'owner?': 'string | null',
                    'storage?': type({
                      'disk_size_bytes?': 'number.integer | null',
                      's3_size_bytes?': 'number.integer | null',
                    }),
                  }),
                  'log_indexer?': type({
                    'is_alive?': 'boolean',
                    'state?': "'running' | 'stale' | 'never_started'",
                    'last_locked_at?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'owner?': 'string | null',
                    'storage?': type({
                      'disk_size_bytes?': 'number.integer | null',
                      's3_size_bytes?': 'number.integer | null',
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
