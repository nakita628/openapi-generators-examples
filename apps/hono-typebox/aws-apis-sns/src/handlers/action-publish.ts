import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MessageAttributeValueSchema } from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    tbValidator(
      'query',
      Type.Object({
        TopicArn: Type.Optional(Type.String()),
        TargetArn: Type.Optional(Type.String()),
        PhoneNumber: Type.Optional(Type.String()),
        Message: Type.String(),
        Subject: Type.Optional(Type.String()),
        MessageStructure: Type.Optional(Type.String()),
        MessageAttributes: Type.Optional(Type.Record(Type.String(), MessageAttributeValueSchema)),
        MessageDeduplicationId: Type.Optional(Type.String()),
        MessageGroupId: Type.Optional(Type.String()),
        Action: Type.Literal('Publish'),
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
    '/#Action=Publish',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('Publish'), Version: Type.Literal('2010-03-31') }),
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
