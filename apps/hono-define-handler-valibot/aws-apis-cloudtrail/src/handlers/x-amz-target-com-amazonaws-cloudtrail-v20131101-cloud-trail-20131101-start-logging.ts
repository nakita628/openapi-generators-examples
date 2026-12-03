import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLoggingHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLoggingHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartLogging',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLoggingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
