import { Hono } from 'hono'
import {
  getActionUpdateSecurityGroupRuleDescriptionsIngressHandler,
  postActionUpdateSecurityGroupRuleDescriptionsIngressHandler,
} from '../routes'

export const actionUpdateSecurityGroupRuleDescriptionsIngressHandler = new Hono()
  .get(
    '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    getActionUpdateSecurityGroupRuleDescriptionsIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateSecurityGroupRuleDescriptionsIngress',
    postActionUpdateSecurityGroupRuleDescriptionsIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
