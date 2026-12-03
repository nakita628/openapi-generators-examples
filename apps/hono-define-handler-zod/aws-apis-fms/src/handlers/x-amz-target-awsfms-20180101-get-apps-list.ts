import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetAppsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetAppsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetAppsList',
  postXAmzTargetAWSFMS20180101GetAppsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
