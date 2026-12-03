import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema, SnapshotDescriptionSchema, UsageSchema } from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'List of storage snapshots',
      description: 'Get list of snapshots of the whole storage',
      operationId: 'list_full_snapshots',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request', examples: [0.002] })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                  result: z.array(SnapshotDescriptionSchema).exactOptional(),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Create storage snapshot',
      description: 'Create new snapshot of the whole storage',
      operationId: 'create_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request', examples: [0.002] })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                  result: SnapshotDescriptionSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request' })
                    .exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('query', z.object({ wait: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download storage snapshot',
      description: 'Download specified snapshot of the whole storage as a file',
      operationId: 'get_full_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      operationId: 'delete_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request', examples: [0.002] })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                  result: z.boolean().exactOptional(),
                }),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  time: z
                    .float32()
                    .meta({ description: 'Time spent to process this request' })
                    .exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
        '4XX': {
          description: 'error',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ snapshot_name: z.string() })),
    validator('query', z.object({ wait: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
