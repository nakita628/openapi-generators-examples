import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTags',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
