import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DeleteNotificationChannelHandler } from '../routes'

export const xAmzTargetAwsfms20180101DeleteNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
  postXAmzTargetAWSFMS20180101DeleteNotificationChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
