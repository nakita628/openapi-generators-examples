import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayCreateBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
  postXAmzTargetAWSBudgetServiceGatewayCreateBudgetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
