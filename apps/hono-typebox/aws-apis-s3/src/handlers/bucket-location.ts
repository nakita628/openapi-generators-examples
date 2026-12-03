import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketLocationHandler = new Hono().get(
  '/:Bucket#location',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator('query', Type.Object({ location: Type.Literal(true) })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
