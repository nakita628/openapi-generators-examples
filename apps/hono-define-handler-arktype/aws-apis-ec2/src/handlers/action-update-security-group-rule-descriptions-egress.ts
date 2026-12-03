import { Hono } from 'hono'
import {
  getActionUpdateSecurityGroupRuleDescriptionsEgressHandler,
  postActionUpdateSecurityGroupRuleDescriptionsEgressHandler,
} from '../routes'

export const actionUpdateSecurityGroupRuleDescriptionsEgressHandler = new Hono()
  .get(
    '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    getActionUpdateSecurityGroupRuleDescriptionsEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateSecurityGroupRuleDescriptionsEgress',
    postActionUpdateSecurityGroupRuleDescriptionsEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
