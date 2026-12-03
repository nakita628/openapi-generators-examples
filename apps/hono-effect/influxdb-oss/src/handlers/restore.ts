import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { BucketMetadataManifestSchema } from '../components'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    sValidator(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BucketMetadataManifestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/shards/:shardID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shardID: Schema.String }))),
    sValidator(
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
