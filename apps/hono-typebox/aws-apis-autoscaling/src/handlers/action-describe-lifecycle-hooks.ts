import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AsciiStringMaxLen255Schema } from '../components'

export const actionDescribeLifecycleHooksHandler = new Hono()
  .get(
    '/#Action=DescribeLifecycleHooks',
    tbValidator(
      'query',
      Type.Object({
        AutoScalingGroupName: Type.String({ minLength: 1, maxLength: 255 }),
        LifecycleHookNames: Type.Optional(Type.Array(AsciiStringMaxLen255Schema, { maxItems: 50 })),
        Action: Type.Literal('DescribeLifecycleHooks'),
        Version: Type.Literal('2011-01-01'),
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
    '/#Action=DescribeLifecycleHooks',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeLifecycleHooks'),
        Version: Type.Literal('2011-01-01'),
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
