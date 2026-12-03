import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDisableAwsNetworkPerformanceMetricSubscriptionHandler = new Hono()
  .get(
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    sValidator(
      'query',
      z.object({
        Source: z.string().exactOptional(),
        Destination: z.string().exactOptional(),
        Metric: z.literal('aggregate-latency').exactOptional(),
        Statistic: z.literal('p50').exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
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
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DisableAwsNetworkPerformanceMetricSubscription'),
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
