import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDescribeSpotFleetRequestHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeSpotFleetRequestHistory',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        EventType: z
          .enum(['instanceChange', 'fleetRequestChange', 'error', 'information'])
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        SpotFleetRequestId: z.string(),
        StartTime: z.iso.datetime({ offset: true }),
        Action: z.literal('DescribeSpotFleetRequestHistory'),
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
    '/#Action=DescribeSpotFleetRequestHistory',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DescribeSpotFleetRequestHistory'),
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
