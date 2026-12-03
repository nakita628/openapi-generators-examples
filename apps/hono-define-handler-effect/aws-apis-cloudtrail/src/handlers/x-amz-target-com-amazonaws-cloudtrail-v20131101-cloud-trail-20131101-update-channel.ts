import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
