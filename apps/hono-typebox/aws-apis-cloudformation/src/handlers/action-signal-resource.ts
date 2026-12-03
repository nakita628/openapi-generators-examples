import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionSignalResourceHandler = new Hono()
  .get(
    '/#Action=SignalResource',
    tbValidator(
      'query',
      Type.Object({
        StackName: Type.String({
          pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
          minLength: 1,
        }),
        LogicalResourceId: Type.String(),
        UniqueId: Type.String({ minLength: 1, maxLength: 64 }),
        Status: Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')]),
        Action: Type.Literal('SignalResource'),
        Version: Type.Literal('2010-05-15'),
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
    '/#Action=SignalResource',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('SignalResource'), Version: Type.Literal('2010-05-15') }),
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
