import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionDescribeEnvironmentManagedActionsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActions',
    tbValidator(
      'query',
      Type.Object({
        EnvironmentName: Type.Optional(Type.String()),
        EnvironmentId: Type.Optional(Type.String()),
        Status: Type.Optional(
          Type.Union([
            Type.Literal('Scheduled'),
            Type.Literal('Pending'),
            Type.Literal('Running'),
            Type.Literal('Unknown'),
          ]),
        ),
        Action: Type.Literal('DescribeEnvironmentManagedActions'),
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
    '/#Action=DescribeEnvironmentManagedActions',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeEnvironmentManagedActions'),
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
