import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSetAlarmStateHandler = new Hono()
  .get(
    '/#Action=SetAlarmState',
    sValidator(
      'query',
      v.object({
        AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        StateValue: v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA']),
        StateReason: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1023)),
        StateReasonData: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000))),
        Action: v.literal('SetAlarmState'),
        Version: v.literal('2010-08-01'),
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
    '/#Action=SetAlarmState',
    sValidator(
      'query',
      v.object({ Action: v.literal('SetAlarmState'), Version: v.literal('2010-08-01') }),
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
