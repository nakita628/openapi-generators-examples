import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallHandler } from '../routes'

export const xAmzTargetAwsfms20180101AssociateThirdPartyFirewallHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
  postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
