import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
