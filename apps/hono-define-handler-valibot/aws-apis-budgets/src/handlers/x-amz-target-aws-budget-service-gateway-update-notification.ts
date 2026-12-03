import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayUpdateNotificationHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayUpdateNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
  postXAmzTargetAWSBudgetServiceGatewayUpdateNotificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
