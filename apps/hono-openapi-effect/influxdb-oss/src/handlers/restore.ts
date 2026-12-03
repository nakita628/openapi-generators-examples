import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  BucketMetadataManifestSchema,
  RestoredBucketMappingsSchema,
  GeneralServerErrorResponse,
} from '../components'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    describeRoute({
      operationId: 'PostRestoreKV',
      tags: ['Restore'],
      summary: 'Overwrite the embedded KV store on the server with a backed-up snapshot.',
      responses: {
        '200': {
          description: 'KV store successfully overwritten.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'token is the root token for the instance after restore (this is overwritten during the restore)',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '204': { description: 'KV store successfully overwritten.' },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-encoding': Schema.Literals(['gzip', 'identity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
            .annotate({
              description:
                'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
            }),
          'content-type': Schema.Literal('application/octet-stream').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/sql',
    describeRoute({
      operationId: 'PostRestoreSQL',
      tags: ['Restore'],
      summary: 'Overwrite the embedded SQL store on the server with a backed-up snapshot.',
      responses: {
        '204': { description: 'SQL store successfully overwritten.' },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-encoding': Schema.Literals(['gzip', 'identity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
            .annotate({
              description:
                'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
            }),
          'content-type': Schema.Literal('application/octet-stream').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucket/:bucketID',
    describeRoute({
      operationId: 'PostRestoreBucketID',
      tags: ['Restore'],
      summary: 'Overwrite storage metadata for a bucket with shard info from a backup.',
      deprecated: true,
      responses: {
        '200': {
          description: 'ID mappings for shards in bucket.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-type': Schema.Literal('application/octet-stream').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucketMetadata',
    describeRoute({
      operationId: 'PostRestoreBucketMetadata',
      tags: ['Restore'],
      summary: 'Create a new bucket pre-seeded with shard info from a backup.',
      responses: {
        '201': {
          description: 'ID mappings for shards in new bucket.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestoredBucketMappingsSchema)),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketMetadataManifestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/shards/:shardID',
    describeRoute({
      operationId: 'PostRestoreShardId',
      tags: ['Restore'],
      summary: 'Restore a TSM snapshot into a shard.',
      responses: {
        '204': { description: 'TSM snapshot successfully restored.' },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shardID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-encoding': Schema.Literals(['gzip', 'identity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
            .annotate({
              description:
                'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
            }),
          'content-type': Schema.Literal('application/octet-stream').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
