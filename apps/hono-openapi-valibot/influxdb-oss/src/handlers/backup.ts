import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'accept-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        '404': {
          description: 'Shard not found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        shardID: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'accept-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
        'gzip-compression-level': v.optional(v.picklist(['none', 'default', 'speedy', 'full'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
