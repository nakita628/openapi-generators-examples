import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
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
  sValidator(
    'json',
    z.object({
      RuleName: z
        .string()
        .meta({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
      RuleARN: z
        .string()
        .meta({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
