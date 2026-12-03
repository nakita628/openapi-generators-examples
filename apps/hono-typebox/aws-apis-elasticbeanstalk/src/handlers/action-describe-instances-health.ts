import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InstancesHealthAttributeSchema } from '../components'

export const actionDescribeInstancesHealthHandler = new Hono()
  .get(
    '/#Action=DescribeInstancesHealth',
    tbValidator(
      'query',
      Type.Object({
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        EnvironmentId: Type.Optional(Type.String()),
        AttributeNames: Type.Optional(Type.Array(InstancesHealthAttributeSchema)),
        NextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        Action: Type.Literal('DescribeInstancesHealth'),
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
    '/#Action=DescribeInstancesHealth',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeInstancesHealth'),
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
