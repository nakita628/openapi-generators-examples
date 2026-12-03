import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WeekDaySchema } from '../components'

export const actionModifyInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventWindow',
    sValidator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Name?': 'string',
        InstanceEventWindowId: 'string',
        'TimeRange?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'StartWeekDay?': type(WeekDaySchema).and(
                type('unknown').describe('The day on which the time range begins.'),
              ),
              'StartHour?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 23'),
              ).and(type('unknown').describe('The hour when the time range begins.')),
              'EndWeekDay?': type(WeekDaySchema).and(
                type('unknown').describe('The day on which the time range ends.'),
              ),
              'EndHour?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 23'),
              ).and(type('unknown').describe('The hour when the time range ends.')),
            }).describe(
              'The start day and time and the end day and time of the time range, in UTC.',
            ),
          ).array(),
        ),
        'CronExpression?': 'string',
        Action: "'ModifyInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyInstanceEventWindow',
    sValidator('query', type({ Action: "'ModifyInstanceEventWindow'", Version: "'2016-11-15'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
