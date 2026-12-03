import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRateBasedRuleRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128CreateRateBasedRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateRateBasedRule',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRateBasedRule'",
    }),
  ),
  sValidator('json', CreateRateBasedRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
