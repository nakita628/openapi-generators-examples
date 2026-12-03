import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetThirdPartyFirewallAssociationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
