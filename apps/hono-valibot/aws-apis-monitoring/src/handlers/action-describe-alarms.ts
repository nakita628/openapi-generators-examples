import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AlarmNameSchema, AlarmTypeSchema } from '../components'

export const actionDescribeAlarmsHandler = new Hono()
  .get(
    '/#Action=DescribeAlarms',
    sValidator(
      'query',
      v.object({
        AlarmNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlarmNameSchema),
            v.maxLength(100),
          ),
        ),
        AlarmNamePrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        AlarmTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AlarmTypeSchema),
          ),
        ),
        ChildrenOfAlarmName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        ParentsOfAlarmName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        StateValue: v.optional(v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])),
        ActionPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAlarms'),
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
    '/#Action=DescribeAlarms',
    sValidator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAlarms'),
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
