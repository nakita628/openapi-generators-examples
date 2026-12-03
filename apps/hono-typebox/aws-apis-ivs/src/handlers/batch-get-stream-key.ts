import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StreamKeyArnSchema } from '../components'

export const batchGetStreamKeyHandler = new Hono().post(
  '/BatchGetStreamKey',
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
      arns: Type.Array(StreamKeyArnSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Array of ARNs, one per stream key.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
