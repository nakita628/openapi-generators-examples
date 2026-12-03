import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InsightRuleNameSchema } from '../components'

export const actionEnableInsightRulesHandler = new Hono()
  .get(
    '/#Action=EnableInsightRules',
    sValidator(
      'query',
      z.object({
        RuleNames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InsightRuleNameSchema),
        ),
        Action: z.literal('EnableInsightRules'),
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
    '/#Action=EnableInsightRules',
    sValidator(
      'query',
      z.object({ Action: z.literal('EnableInsightRules'), Version: z.literal('2010-08-01') }),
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
