import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListSubscribedRuleGroupsRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListSubscribedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSubscribedRuleGroups',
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
      'x-amz-target': v.literal('AWSWAF_Regional_20161128.ListSubscribedRuleGroups'),
    }),
  ),
  sValidator('json', ListSubscribedRuleGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
