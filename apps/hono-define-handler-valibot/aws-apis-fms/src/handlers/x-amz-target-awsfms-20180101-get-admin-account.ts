import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetAdminAccountHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetAdminAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
  postXAmzTargetAWSFMS20180101GetAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
