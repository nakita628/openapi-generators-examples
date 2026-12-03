import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
