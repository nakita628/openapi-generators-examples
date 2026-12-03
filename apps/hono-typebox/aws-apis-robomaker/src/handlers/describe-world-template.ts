import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const describeWorldTemplateHandler = new Hono().post(
  '/describeWorldTemplate',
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
      template: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
