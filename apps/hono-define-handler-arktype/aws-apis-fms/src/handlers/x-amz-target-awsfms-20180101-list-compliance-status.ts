import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListComplianceStatusHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListComplianceStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
  postXAmzTargetAWSFMS20180101ListComplianceStatusHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
