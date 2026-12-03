import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
