import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ acl: Type.Literal(true) })),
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
    '/:Bucket#acl',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ acl: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
          ]),
        ),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-sdk-checksum-algorithm': Type.Optional(
          Type.Union([
            Type.Literal('CRC32'),
            Type.Literal('CRC32C'),
            Type.Literal('SHA1'),
            Type.Literal('SHA256'),
          ]),
        ),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
