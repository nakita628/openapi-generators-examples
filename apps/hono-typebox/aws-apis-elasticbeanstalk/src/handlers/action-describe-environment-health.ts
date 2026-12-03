import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EnvironmentHealthAttributeSchema } from '../components'

export const actionDescribeEnvironmentHealthHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentHealth',
    tbValidator(
      'query',
      Type.Object({
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        EnvironmentId: Type.Optional(Type.String()),
        AttributeNames: Type.Optional(Type.Array(EnvironmentHealthAttributeSchema)),
        Action: Type.Literal('DescribeEnvironmentHealth'),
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
    '/#Action=DescribeEnvironmentHealth',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeEnvironmentHealth'),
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
