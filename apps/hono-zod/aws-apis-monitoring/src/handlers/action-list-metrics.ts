import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DimensionFilterSchema } from '../components'

export const actionListMetricsHandler = new Hono()
  .get(
    '/#Action=ListMetrics',
    sValidator(
      'query',
      z.object({
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255)
          .exactOptional(),
        MetricName: z.string().min(1).max(255).exactOptional(),
        Dimensions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DimensionFilterSchema).max(10),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        RecentlyActive: z.literal('PT3H').exactOptional(),
        IncludeLinkedAccounts: z.stringbool().exactOptional(),
        OwningAccount: z.string().min(1).max(255).exactOptional(),
        Action: z.literal('ListMetrics'),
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
    '/#Action=ListMetrics',
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListMetrics'),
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
