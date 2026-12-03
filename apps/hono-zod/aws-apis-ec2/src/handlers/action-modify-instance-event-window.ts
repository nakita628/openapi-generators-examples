import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WeekDaySchema } from '../components'

export const actionModifyInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventWindow',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        Name: z.string().exactOptional(),
        InstanceEventWindowId: z.string(),
        TimeRange: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  StartWeekDay: z
                    .intersection(
                      WeekDaySchema,
                      z.any().meta({ description: 'The day on which the time range begins.' }),
                    )
                    .exactOptional(),
                  StartHour: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0).max(23),
                      ),
                      z.any().meta({ description: 'The hour when the time range begins.' }),
                    )
                    .exactOptional(),
                  EndWeekDay: z
                    .intersection(
                      WeekDaySchema,
                      z.any().meta({ description: 'The day on which the time range ends.' }),
                    )
                    .exactOptional(),
                  EndHour: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0).max(23),
                      ),
                      z.any().meta({ description: 'The hour when the time range ends.' }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The start day and time and the end day and time of the time range, in UTC.',
                }),
            ),
          )
          .exactOptional(),
        CronExpression: z.string().exactOptional(),
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyInstanceEventWindow',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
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
