import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCustomRulePolicyRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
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
      'x-amz-target': "'StarlingDoveService.GetCustomRulePolicy'",
    }),
  ),
  sValidator('json', GetCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
