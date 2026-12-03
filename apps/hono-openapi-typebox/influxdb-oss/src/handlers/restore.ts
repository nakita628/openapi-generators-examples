import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BucketMetadataManifestSchema,
  RestoredBucketMappingsSchema,
  GeneralServerErrorResponse,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    token: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
              default: 'identity',
            }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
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
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
              default: 'identity',
            }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bucketID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-type': Type.Optional(
            Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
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
              schema: resolver(toStandardSchemaV1(RestoredBucketMappingsSchema)),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(BucketMetadataManifestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ shardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'content-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
              default: 'identity',
            }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
