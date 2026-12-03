import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateContributorInsightsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateContributorInsightsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
  postXAmzTargetDynamoDB20120810UpdateContributorInsightsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
