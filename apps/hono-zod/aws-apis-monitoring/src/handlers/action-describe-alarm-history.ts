import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AlarmTypeSchema } from '../components'

export const actionDescribeAlarmHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeAlarmHistory',
    sValidator(
      'query',
      z.object({
        AlarmName: z.string().min(1).max(255).exactOptional(),
        AlarmTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlarmTypeSchema),
          )
          .exactOptional(),
        HistoryItemType: z.enum(['ConfigurationUpdate', 'StateUpdate', 'Action']).exactOptional(),
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        ScanBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
        Action: z.literal('DescribeAlarmHistory'),
        Version: z.literal('2010-08-01'),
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
    '/#Action=DescribeAlarmHistory',
    sValidator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeAlarmHistory'),
        Version: z.literal('2010-08-01'),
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
