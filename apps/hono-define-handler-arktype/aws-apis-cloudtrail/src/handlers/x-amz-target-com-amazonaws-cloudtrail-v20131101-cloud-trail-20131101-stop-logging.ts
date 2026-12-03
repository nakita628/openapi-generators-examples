import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
