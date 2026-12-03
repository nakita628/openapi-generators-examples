import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeContributorInsightsHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeContributorInsightsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
  postXAmzTargetDynamoDB20120810DescribeContributorInsightsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
