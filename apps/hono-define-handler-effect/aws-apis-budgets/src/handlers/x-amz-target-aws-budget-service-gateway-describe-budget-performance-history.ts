import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
