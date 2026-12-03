import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AddressSchema, MessageTagSchema, BulkEmailDestinationSchema } from '../components'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    tbValidator(
      'query',
      Type.Object({
        Source: Type.String(),
        SourceArn: Type.Optional(Type.String()),
        ReplyToAddresses: Type.Optional(Type.Array(AddressSchema)),
        ReturnPath: Type.Optional(Type.String()),
        ReturnPathArn: Type.Optional(Type.String()),
        ConfigurationSetName: Type.Optional(Type.String()),
        DefaultTags: Type.Optional(Type.Array(MessageTagSchema)),
        Template: Type.String(),
        TemplateArn: Type.Optional(Type.String()),
        DefaultTemplateData: Type.Optional(Type.String({ maxLength: 262144 })),
        Destinations: Type.Array(BulkEmailDestinationSchema),
        Action: Type.Literal('SendBulkTemplatedEmail'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=SendBulkTemplatedEmail',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('SendBulkTemplatedEmail'),
        Version: Type.Literal('2010-12-01'),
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
