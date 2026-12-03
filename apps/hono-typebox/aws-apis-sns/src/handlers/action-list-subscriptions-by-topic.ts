import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionListSubscriptionsByTopicHandler = new Hono()
  .get(
    '/#Action=ListSubscriptionsByTopic',
    tbValidator(
      'query',
      Type.Object({
        TopicArn: Type.String(),
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('ListSubscriptionsByTopic'),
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
    '/#Action=ListSubscriptionsByTopic',
    tbValidator(
      'query',
      Type.Object({
        NextToken: Type.Optional(Type.String()),
        Action: Type.Literal('ListSubscriptionsByTopic'),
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
