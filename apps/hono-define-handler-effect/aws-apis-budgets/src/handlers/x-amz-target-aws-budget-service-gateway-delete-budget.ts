import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDeleteBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
