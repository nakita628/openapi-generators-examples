import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketOwnershipControlsHandler = new Hono()
  .get(
    '/:Bucket#ownershipControls',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ ownershipControls: Type.Literal(true) })),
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
    '/:Bucket#ownershipControls',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ ownershipControls: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'content-md5': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#ownershipControls',
    tbValidator('param', Type.Object({ Bucket: Type.String() })),
    tbValidator('query', Type.Object({ ownershipControls: Type.Literal(true) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
