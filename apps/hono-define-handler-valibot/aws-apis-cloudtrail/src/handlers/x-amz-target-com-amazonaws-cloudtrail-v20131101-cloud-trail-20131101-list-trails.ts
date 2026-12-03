import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
