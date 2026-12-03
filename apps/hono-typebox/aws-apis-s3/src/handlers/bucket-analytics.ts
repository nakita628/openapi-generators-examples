import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketAnalyticsHandler = new Hono().get(
  '/:Bucket#analytics',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      'continuation-token': Type.Optional(Type.String()),
      analytics: Type.Literal(true),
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
