import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutOrganizationConfigRuleRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServicePutOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule',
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
      'x-amz-target': "'StarlingDoveService.PutOrganizationConfigRule'",
    }),
  ),
  sValidator('json', PutOrganizationConfigRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
