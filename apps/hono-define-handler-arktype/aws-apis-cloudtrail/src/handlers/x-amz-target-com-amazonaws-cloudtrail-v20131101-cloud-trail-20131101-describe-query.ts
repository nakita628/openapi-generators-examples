import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
