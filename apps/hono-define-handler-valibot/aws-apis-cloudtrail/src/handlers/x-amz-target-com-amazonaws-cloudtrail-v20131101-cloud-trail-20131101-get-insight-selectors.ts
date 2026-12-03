import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetInsightSelectors',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
