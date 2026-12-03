import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayCreateNotificationHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayCreateNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
  postXAmzTargetAWSBudgetServiceGatewayCreateNotificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
