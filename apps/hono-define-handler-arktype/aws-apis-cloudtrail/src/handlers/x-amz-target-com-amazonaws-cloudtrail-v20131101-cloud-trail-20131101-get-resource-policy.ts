import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetResourcePolicy',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
