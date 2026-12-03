import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHistoriesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
