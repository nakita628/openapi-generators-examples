import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateRuleGroupRequestSchema } from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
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
      'x-amz-target': "'NetworkFirewall_20201112.UpdateRuleGroup'",
    }),
  ),
  sValidator('json', UpdateRuleGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
