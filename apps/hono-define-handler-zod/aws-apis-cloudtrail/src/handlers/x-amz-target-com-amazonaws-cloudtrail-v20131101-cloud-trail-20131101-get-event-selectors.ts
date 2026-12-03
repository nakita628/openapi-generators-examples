import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectorsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectorsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventSelectors',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectorsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
