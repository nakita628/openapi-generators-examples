import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConfigRuleRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigRule',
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
      'x-amz-target': "'StarlingDoveService.DeleteConfigRule'",
    }),
  ),
  sValidator('json', DeleteConfigRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
