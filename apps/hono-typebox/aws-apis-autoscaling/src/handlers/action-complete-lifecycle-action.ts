import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionCompleteLifecycleActionHandler = new Hono()
  .get(
    '/#Action=CompleteLifecycleAction',
    tbValidator(
      'query',
      Type.Object({
        LifecycleHookName: Type.String({
          pattern: '[A-Za-z0-9\\-_\\/]+',
          minLength: 1,
          maxLength: 255,
        }),
        AutoScalingGroupName: Type.String({ minLength: 1, maxLength: 1600 }),
        LifecycleActionToken: Type.Optional(Type.String({ minLength: 36, maxLength: 36 })),
        LifecycleActionResult: Type.String(),
        InstanceId: Type.Optional(Type.String({ minLength: 1, maxLength: 19 })),
        Action: Type.Literal('CompleteLifecycleAction'),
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
    '/#Action=CompleteLifecycleAction',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CompleteLifecycleAction'),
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
