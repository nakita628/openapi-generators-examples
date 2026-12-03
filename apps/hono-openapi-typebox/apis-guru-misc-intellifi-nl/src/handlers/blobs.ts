import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BlobSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  OkPostResponse,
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

export const blobsHandler = new Hono()
  .get(
    '/blobs',
    describeRoute({
      operationId: 'getBlobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ResponseEnvelopeSchema,
                    Type.Object({ results: Type.Optional(Type.Array(BlobSchema)) }),
                  ]),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of blobs',
        },
      },
      summary: 'Get all binary large objects (blob)',
      tags: ['blobs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ format: 'date-time' })),
          after_id: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          before_id: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          from_id: Type.Optional(Type.String()),
          id_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          populate: Type.Optional(Type.String()),
          results_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          select: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String({ default: '-id' })),
          until: Type.Optional(Type.String()),
          until_id: Type.Optional(Type.String()),
          timeout_s: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(IdReadOnlySchema),
          time_created: Type.Optional(TimeCreatedSchema),
          time_updated: Type.Optional(TimeUpdatedSchema),
          hash: Type.Optional(Type.String()),
          blob_key: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          filename: Type.Optional(Type.String()),
          time_last_accessed: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blobs',
    describeRoute({
      operationId: 'addBlob',
      responses: { '201': OkPostResponse },
      summary: 'Create binary large object (blob) metadata',
      tags: ['blobs'],
    }),
    validator('json', toStandardSchemaV1(BlobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id',
    describeRoute({
      operationId: 'getBlobMetadataById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BlobSchema)) } },
          description: 'A JSON object containing the blob',
        },
      },
      summary: 'Get binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blobs/:id',
    describeRoute({
      operationId: 'deleteBlob',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id/download/:filename',
    describeRoute({
      operationId: 'getBlobById',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'The stored binary blob',
        },
      },
      summary: 'Download a binary large object (blob)',
      tags: ['blobs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), filename: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blobs/:id/upload',
    describeRoute({
      operationId: 'uploadBlobById',
      responses: { '200': { description: 'Upload was successful' } },
      summary: 'Create binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
