import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) })),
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
                z.object({
                  job_index: z
                    .object({
                      disk_size_bytes: z.int().nullable().exactOptional(),
                      s3_size_bytes: z.int().nullable().exactOptional(),
                    })
                    .exactOptional(),
                  service_log_index: z
                    .object({
                      disk_size_bytes: z.int().nullable().exactOptional(),
                      s3_size_bytes: z.int().nullable().exactOptional(),
                    })
                    .exactOptional(),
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
                z.object({
                  job_indexer: z
                    .object({
                      is_alive: z.boolean().exactOptional(),
                      state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
                      last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                      owner: z.string().nullable().exactOptional(),
                      storage: z
                        .object({
                          disk_size_bytes: z.int().nullable().exactOptional(),
                          s3_size_bytes: z.int().nullable().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  log_indexer: z
                    .object({
                      is_alive: z.boolean().exactOptional(),
                      state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
                      last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                      owner: z.string().nullable().exactOptional(),
                      storage: z
                        .object({
                          disk_size_bytes: z.int().nullable().exactOptional(),
                          s3_size_bytes: z.int().nullable().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
