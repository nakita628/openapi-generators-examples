import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DeleteAppsListHandler } from '../routes'

export const xAmzTargetAwsfms20180101DeleteAppsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
  postXAmzTargetAWSFMS20180101DeleteAppsListHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
