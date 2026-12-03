import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionRecordLifecycleActionHeartbeatHandler = new Hono()
  .get(
    '/#Action=RecordLifecycleActionHeartbeat',
    sValidator(
      'query',
      z.object({
        LifecycleHookName: z
          .string()
          .regex(/[A-Za-z0-9\-_\/]+/)
          .min(1)
          .max(255),
        AutoScalingGroupName: z.string().min(1).max(1600),
        LifecycleActionToken: z.string().length(36).exactOptional(),
        InstanceId: z.string().min(1).max(19).exactOptional(),
        Action: z.literal('RecordLifecycleActionHeartbeat'),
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
    '/#Action=RecordLifecycleActionHeartbeat',
    sValidator(
      'query',
      z.object({
        Action: z.literal('RecordLifecycleActionHeartbeat'),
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
