import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetChannel',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
