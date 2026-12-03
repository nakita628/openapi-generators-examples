import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
