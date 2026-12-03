import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStoreHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventDataStore',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStoreHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
