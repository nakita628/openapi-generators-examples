import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AttributeValueSchema, TagSchema } from '../components'

export const actionCreateTopicHandler = new Hono()
  .get(
    '/#Action=CreateTopic',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.String(),
        Attributes: Type.Optional(Type.Record(Type.String(), AttributeValueSchema)),
        Tags: Type.Optional(Type.Array(TagSchema)),
        DataProtectionPolicy: Type.Optional(Type.String()),
        Action: Type.Literal('CreateTopic'),
        Version: Type.Literal('2010-03-31'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateTopic',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateTopic'), Version: Type.Literal('2010-03-31') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
