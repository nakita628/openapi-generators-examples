import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PublishBatchRequestEntrySchema } from '../components'

export const actionPublishBatchHandler = new Hono()
  .get(
    '/#Action=PublishBatch',
    tbValidator(
      'query',
      Type.Object({
        TopicArn: Type.String(),
        PublishBatchRequestEntries: Type.Array(PublishBatchRequestEntrySchema),
        Action: Type.Literal('PublishBatch'),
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
    '/#Action=PublishBatch',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('PublishBatch'), Version: Type.Literal('2010-03-31') }),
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
