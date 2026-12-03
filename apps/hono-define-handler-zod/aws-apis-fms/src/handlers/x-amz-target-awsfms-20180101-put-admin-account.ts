import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutAdminAccountHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutAdminAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
  postXAmzTargetAWSFMS20180101PutAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
