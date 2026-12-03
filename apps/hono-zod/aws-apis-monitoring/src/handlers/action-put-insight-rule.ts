import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema } from '../components'

export const actionPutInsightRuleHandler = new Hono()
  .get(
    '/#Action=PutInsightRule',
    sValidator(
      'query',
      z.object({
        RuleName: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(128),
        RuleState: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(32)
          .exactOptional(),
        RuleDefinition: z
          .string()
          .regex(/[\x00-\x7F]+/)
          .min(1)
          .max(8192),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema),
          )
          .exactOptional(),
        Action: z.literal('PutInsightRule'),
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
    '/#Action=PutInsightRule',
    sValidator(
      'query',
      z.object({ Action: z.literal('PutInsightRule'), Version: z.literal('2010-08-01') }),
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
