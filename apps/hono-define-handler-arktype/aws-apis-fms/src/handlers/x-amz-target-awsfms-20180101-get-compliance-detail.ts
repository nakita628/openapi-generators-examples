import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetComplianceDetailHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetComplianceDetailHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
  postXAmzTargetAWSFMS20180101GetComplianceDetailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
