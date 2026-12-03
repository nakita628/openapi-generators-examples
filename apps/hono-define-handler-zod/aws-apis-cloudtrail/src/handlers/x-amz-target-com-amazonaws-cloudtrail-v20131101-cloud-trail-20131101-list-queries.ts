import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
