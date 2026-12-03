import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAvailableManagedRuleGroupsRequestSchema } from '../components'

export const xAmzTargetAwswaf20190729ListAvailableManagedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListAvailableManagedRuleGroups'",
    }),
  ),
  sValidator('json', ListAvailableManagedRuleGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
