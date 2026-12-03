import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteOrganizationConfigRuleRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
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
      'x-amz-target': "'StarlingDoveService.DeleteOrganizationConfigRule'",
    }),
  ),
  sValidator('json', DeleteOrganizationConfigRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
