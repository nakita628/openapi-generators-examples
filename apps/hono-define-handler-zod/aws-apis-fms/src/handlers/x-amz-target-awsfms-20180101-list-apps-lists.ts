import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListAppsListsHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListAppsListsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
  postXAmzTargetAWSFMS20180101ListAppsListsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
