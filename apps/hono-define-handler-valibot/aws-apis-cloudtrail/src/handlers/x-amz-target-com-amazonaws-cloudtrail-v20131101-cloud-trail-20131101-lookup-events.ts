import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
