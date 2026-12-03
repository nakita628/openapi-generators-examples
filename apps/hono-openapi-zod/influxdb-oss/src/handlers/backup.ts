import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, MetadataBackupSchema, GeneralServerErrorResponse } from '../components'

export const backupHandler = new Hono()
  .get(
    '/backup/kv',
    describeRoute({
      operationId: 'GetBackupKV',
      tags: ['Backup'],
      summary:
        "Download snapshot of metadata stored in the server's embedded KV store. Don't use with InfluxDB versions greater than InfluxDB 2.1.x.",
      description:
        "Retrieves a snapshot of metadata stored in the server's embedded KV store.\nInfluxDB versions greater than 2.1.x don't include metadata stored in embedded SQL;\navoid using this endpoint with versions greater than 2.1.x.\n",
      deprecated: true,
      responses: {
        '200': {
          description: 'Success. The response contains a snapshot of KV metadata.',
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/metadata',
    describeRoute({
      operationId: 'GetBackupMetadata',
      tags: ['Backup'],
      summary: 'Download snapshot of all metadata in the server',
      responses: {
        '200': {
          description: 'Snapshot of metadata',
          headers: {
            'Content-Encoding': {
              description:
                'Lists any encodings (usually compression algorithms) that have been applied to the response payload.',
              schema: {
                type: 'string',
                description:
                  'The content coding: `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
                default: 'identity',
                enum: ['gzip', 'identity'],
              },
            },
          },
          content: { 'multipart/mixed': { schema: resolver(MetadataBackupSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'accept-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/shards/:shardID',
    describeRoute({
      operationId: 'GetBackupShardId',
      tags: ['Backup'],
      summary: 'Download snapshot of all TSM data in a shard',
      responses: {
        '200': {
          description: 'TSM snapshot.',
          headers: {
            'Content-Encoding': {
              description:
                'Lists any encodings (usually compression algorithms) that have been applied to the response payload.',
              schema: {
                type: 'string',
                description:
                  'The content coding: `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
                default: 'identity',
                enum: ['gzip', 'identity'],
              },
            },
          },
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Shard not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ shardID: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ since: z.iso.datetime({ offset: true }).exactOptional() })),
    validator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'accept-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          })
          .exactOptional(),
        'gzip-compression-level': z.enum(['none', 'default', 'speedy', 'full']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
