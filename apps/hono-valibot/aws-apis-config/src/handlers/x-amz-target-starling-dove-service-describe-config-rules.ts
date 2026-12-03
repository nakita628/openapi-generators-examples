import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeConfigRulesRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigRulesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
  sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DescribeConfigRules'),
    }),
  ),
  sValidator('json', DescribeConfigRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
