import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetNotificationChannelHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
  postXAmzTargetAWSFMS20180101GetNotificationChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
