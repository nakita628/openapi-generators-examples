import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteRuleRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteRule'",
    }),
  ),
  sValidator('json', DeleteRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
