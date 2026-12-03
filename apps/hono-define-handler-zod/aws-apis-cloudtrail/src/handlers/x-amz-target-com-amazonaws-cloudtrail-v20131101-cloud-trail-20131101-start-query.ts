import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
