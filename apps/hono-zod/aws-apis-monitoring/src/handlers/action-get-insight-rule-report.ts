import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InsightRuleMetricNameSchema } from '../components'

export const actionGetInsightRuleReportHandler = new Hono()
  .get(
    '/#Action=GetInsightRuleReport',
    sValidator(
      'query',
      z.object({
        RuleName: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(128),
        StartTime: z.iso.datetime({ offset: true }),
        EndTime: z.iso.datetime({ offset: true }),
        Period: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        MaxContributorCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InsightRuleMetricNameSchema),
          )
          .exactOptional(),
        OrderBy: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(32)
          .exactOptional(),
        Action: z.literal('GetInsightRuleReport'),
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
    '/#Action=GetInsightRuleReport',
    sValidator(
      'query',
      z.object({ Action: z.literal('GetInsightRuleReport'), Version: z.literal('2010-08-01') }),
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
