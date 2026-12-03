import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, MetadataBackupSchema, GeneralServerErrorResponse } from '../components'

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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'multipart/mixed': { schema: resolver(toStandardSchemaV1(MetadataBackupSchema)) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'accept-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
              default: 'identity',
            }),
          ),
        }),
      ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'Shard not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          shardID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ since: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          'accept-encoding': Type.Optional(
            Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
              description:
                'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
              default: 'identity',
            }),
          ),
          'gzip-compression-level': Type.Optional(
            Type.Union([
              Type.Literal('none'),
              Type.Literal('default'),
              Type.Literal('speedy'),
              Type.Literal('full'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
