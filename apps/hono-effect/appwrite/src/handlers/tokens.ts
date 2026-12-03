import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tokensHandler = new Hono()
  .get(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ queries: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/buckets/:bucketId/files/:fileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expire: Schema.optionalKey(Schema.String.annotate({ description: 'Token expiry date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expire: Schema.optionalKey(
            Schema.String.annotate({ description: 'File token expiry date' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
