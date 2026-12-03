import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutEventSelectors',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
