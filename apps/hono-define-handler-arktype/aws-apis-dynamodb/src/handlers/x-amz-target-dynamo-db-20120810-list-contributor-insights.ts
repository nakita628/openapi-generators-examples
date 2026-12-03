import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810ListContributorInsightsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810ListContributorInsightsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
  postXAmzTargetDynamoDB20120810ListContributorInsightsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
