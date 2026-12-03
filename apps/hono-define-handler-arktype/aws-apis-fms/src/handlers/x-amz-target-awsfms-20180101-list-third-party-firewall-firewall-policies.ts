import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListThirdPartyFirewallFirewallPoliciesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
