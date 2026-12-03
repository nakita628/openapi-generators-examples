import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDeleteNotificationHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDeleteNotificationHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
  postXAmzTargetAWSBudgetServiceGatewayDeleteNotificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
