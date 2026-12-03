import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
