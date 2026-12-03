import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListChannels',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
