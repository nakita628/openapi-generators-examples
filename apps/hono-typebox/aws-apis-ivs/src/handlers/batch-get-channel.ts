import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ChannelArnSchema } from '../components'

export const batchGetChannelHandler = new Hono().post(
  '/BatchGetChannel',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      arns: Type.Array(ChannelArnSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Array of ARNs, one per channel.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
