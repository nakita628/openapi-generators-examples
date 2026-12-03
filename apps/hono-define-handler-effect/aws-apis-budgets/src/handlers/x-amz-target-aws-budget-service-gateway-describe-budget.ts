import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
