import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallHandler } from '../routes'

export const xAmzTargetAwsfms20180101DisassociateThirdPartyFirewallHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
  postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
