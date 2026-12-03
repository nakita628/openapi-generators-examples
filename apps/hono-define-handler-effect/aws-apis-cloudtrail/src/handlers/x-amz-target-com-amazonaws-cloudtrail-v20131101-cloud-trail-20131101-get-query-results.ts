import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsHandler } from '../routes'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
