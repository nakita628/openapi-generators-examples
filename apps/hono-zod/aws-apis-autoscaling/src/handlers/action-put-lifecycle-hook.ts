import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionPutLifecycleHookHandler = new Hono()
  .get(
    '/#Action=PutLifecycleHook',
    sValidator(
      'query',
      z.object({
        LifecycleHookName: z
          .string()
          .regex(/[A-Za-z0-9\-_\/]+/)
          .min(1)
          .max(255),
        AutoScalingGroupName: z.string().min(1).max(255),
        LifecycleTransition: z.string().exactOptional(),
        RoleARN: z.string().min(1).max(255).exactOptional(),
        NotificationTargetARN: z.string().min(0).max(255).exactOptional(),
        NotificationMetadata: z.string().min(1).max(1023).exactOptional(),
        HeartbeatTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DefaultResult: z.string().exactOptional(),
        Action: z.literal('PutLifecycleHook'),
        Version: z.literal('2011-01-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutLifecycleHook',
    sValidator(
      'query',
      z.object({ Action: z.literal('PutLifecycleHook'), Version: z.literal('2011-01-01') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
