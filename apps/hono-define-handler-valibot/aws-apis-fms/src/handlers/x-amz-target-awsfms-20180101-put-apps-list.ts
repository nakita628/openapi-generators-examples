import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutAppsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutAppsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
  postXAmzTargetAWSFMS20180101PutAppsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
