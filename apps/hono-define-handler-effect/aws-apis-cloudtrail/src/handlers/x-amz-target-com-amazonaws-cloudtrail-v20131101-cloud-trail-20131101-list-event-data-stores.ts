import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
