import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionRecordLifecycleActionHeartbeatHandler = new Hono()
  .get(
    '/#Action=RecordLifecycleActionHeartbeat',
    sValidator(
      'query',
      v.object({
        LifecycleHookName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        LifecycleActionToken: v.optional(v.pipe(v.string(), v.codePoints(36))),
        InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        Action: v.literal('RecordLifecycleActionHeartbeat'),
        Version: v.literal('2011-01-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RecordLifecycleActionHeartbeat',
    sValidator(
      'query',
      v.object({
        Action: v.literal('RecordLifecycleActionHeartbeat'),
        Version: v.literal('2011-01-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
