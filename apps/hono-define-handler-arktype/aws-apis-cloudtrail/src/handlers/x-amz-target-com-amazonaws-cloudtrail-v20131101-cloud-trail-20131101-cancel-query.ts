import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CancelQuery',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
