import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketReplicationHandler = new Hono()
  .get(
    '/:Bucket#replication',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ replication: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#replication',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ replication: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-bucket-object-lock-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#replication',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ replication: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
