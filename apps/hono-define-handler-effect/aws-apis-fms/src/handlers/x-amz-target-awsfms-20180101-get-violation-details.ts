import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetViolationDetailsHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetViolationDetailsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
  postXAmzTargetAWSFMS20180101GetViolationDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
