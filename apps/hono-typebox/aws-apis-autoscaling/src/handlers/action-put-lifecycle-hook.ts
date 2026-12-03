import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionPutLifecycleHookHandler = new Hono()
  .get(
    '/#Action=PutLifecycleHook',
    tbValidator(
      'query',
      Type.Object({
        LifecycleHookName: Type.String({
          pattern: '[A-Za-z0-9\\-_\\/]+',
          minLength: 1,
          maxLength: 255,
        }),
        AutoScalingGroupName: Type.String({ minLength: 1, maxLength: 255 }),
        LifecycleTransition: Type.Optional(Type.String()),
        RoleARN: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        NotificationTargetARN: Type.Optional(Type.String({ minLength: 0, maxLength: 255 })),
        NotificationMetadata: Type.Optional(Type.String({ minLength: 1, maxLength: 1023 })),
        HeartbeatTimeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        DefaultResult: Type.Optional(Type.String()),
        Action: Type.Literal('PutLifecycleHook'),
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
    '/#Action=PutLifecycleHook',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('PutLifecycleHook'),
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
