import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketInventoryHandler = new Hono().get(
  '/:Bucket#inventory',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      'continuation-token': Type.Optional(Type.String()),
      inventory: Type.Literal(true),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
