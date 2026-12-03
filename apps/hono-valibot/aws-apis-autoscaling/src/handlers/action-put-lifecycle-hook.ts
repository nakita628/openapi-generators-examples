import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionPutLifecycleHookHandler = new Hono()
  .get(
    '/#Action=PutLifecycleHook',
    sValidator(
      'query',
      v.object({
        LifecycleHookName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        LifecycleTransition: v.optional(v.string()),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        NotificationTargetARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        ),
        NotificationMetadata: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1023)),
        ),
        HeartbeatTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DefaultResult: v.optional(v.string()),
        Action: v.literal('PutLifecycleHook'),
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
    '/#Action=PutLifecycleHook',
    sValidator(
      'query',
      v.object({ Action: v.literal('PutLifecycleHook'), Version: v.literal('2011-01-01') }),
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
