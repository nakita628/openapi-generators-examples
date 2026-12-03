import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateRuleRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128UpdateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.UpdateRule',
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
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRule'",
    }),
  ),
  sValidator('json', UpdateRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
