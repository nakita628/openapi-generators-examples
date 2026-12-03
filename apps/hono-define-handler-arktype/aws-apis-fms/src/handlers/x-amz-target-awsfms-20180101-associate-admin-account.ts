import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101AssociateAdminAccountHandler } from '../routes'

export const xAmzTargetAwsfms20180101AssociateAdminAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
  postXAmzTargetAWSFMS20180101AssociateAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
