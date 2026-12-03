import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WeekDaySchema } from '../components'

export const actionModifyInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventWindow',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Name: v.optional(v.string()),
        InstanceEventWindowId: v.string(),
        TimeRange: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    StartWeekDay: v.intersect([
                      WeekDaySchema,
                      v.pipe(v.any(), v.description('The day on which the time range begins.')),
                    ]),
                    StartHour: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0, maximum: 23 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                        v.maxValue(23),
                      ),
                      v.pipe(v.any(), v.description('The hour when the time range begins.')),
                    ]),
                    EndWeekDay: v.intersect([
                      WeekDaySchema,
                      v.pipe(v.any(), v.description('The day on which the time range ends.')),
                    ]),
                    EndHour: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0, maximum: 23 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                        v.maxValue(23),
                      ),
                      v.pipe(v.any(), v.description('The hour when the time range ends.')),
                    ]),
                  }),
                ),
                v.description(
                  'The start day and time and the end day and time of the time range, in UTC.',
                ),
              ),
            ),
          ),
        ),
        CronExpression: v.optional(v.string()),
        Action: v.literal('ModifyInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=ModifyInstanceEventWindow',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ModifyInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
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
