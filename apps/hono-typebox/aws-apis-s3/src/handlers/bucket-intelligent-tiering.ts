import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bucketIntelligentTieringHandler = new Hono().get(
  '/:Bucket#intelligent-tiering',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      'continuation-token': Type.Optional(Type.String()),
      'intelligent-tiering': Type.Literal(true),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-amz-security-token': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
