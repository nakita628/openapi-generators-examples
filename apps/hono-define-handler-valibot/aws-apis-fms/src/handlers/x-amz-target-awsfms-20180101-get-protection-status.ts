import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetProtectionStatusHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetProtectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
  postXAmzTargetAWSFMS20180101GetProtectionStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
