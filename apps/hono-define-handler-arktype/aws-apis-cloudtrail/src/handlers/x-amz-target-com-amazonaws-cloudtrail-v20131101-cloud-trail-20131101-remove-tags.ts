import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTagsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTagsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RemoveTags',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTagsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
