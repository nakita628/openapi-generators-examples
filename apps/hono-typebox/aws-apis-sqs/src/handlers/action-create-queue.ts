import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema, TagValueSchema } from '../components'

export const actionCreateQueueHandler = new Hono()
  .get(
    '/#Action=CreateQueue',
    tbValidator(
      'query',
      Type.Object({
        QueueName: Type.String(),
        Attribute: Type.Optional(Type.Record(Type.String(), StringSchema)),
        Tag: Type.Optional(Type.Record(Type.String(), TagValueSchema)),
        Action: Type.Literal('CreateQueue'),
        Version: Type.Literal('2012-11-05'),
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
    '/#Action=CreateQueue',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateQueue'), Version: Type.Literal('2012-11-05') }),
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
