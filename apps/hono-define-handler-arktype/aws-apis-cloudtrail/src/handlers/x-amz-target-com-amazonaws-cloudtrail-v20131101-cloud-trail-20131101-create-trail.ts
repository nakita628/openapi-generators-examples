import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
