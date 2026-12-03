import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatusHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrailStatus',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
