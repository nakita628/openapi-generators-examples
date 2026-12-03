import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
