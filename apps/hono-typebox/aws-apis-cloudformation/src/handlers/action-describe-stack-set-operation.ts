import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionDescribeStackSetOperationHandler = new Hono()
  .get(
    '/#Action=DescribeStackSetOperation',
    tbValidator(
      'query',
      Type.Object({
        StackSetName: Type.String(),
        OperationId: Type.String({
          pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
          minLength: 1,
          maxLength: 128,
        }),
        CallAs: Type.Optional(Type.Union([Type.Literal('SELF'), Type.Literal('DELEGATED_ADMIN')])),
        Action: Type.Literal('DescribeStackSetOperation'),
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
    '/#Action=DescribeStackSetOperation',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeStackSetOperation'),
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
