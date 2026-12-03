import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutNotificationChannelHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
  postXAmzTargetAWSFMS20180101PutNotificationChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
