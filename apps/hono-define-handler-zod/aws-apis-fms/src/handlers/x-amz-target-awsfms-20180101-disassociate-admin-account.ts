import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DisassociateAdminAccountHandler } from '../routes'

export const xAmzTargetAwsfms20180101DisassociateAdminAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
  postXAmzTargetAWSFMS20180101DisassociateAdminAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
