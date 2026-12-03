import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
  postXAmzTargetAWSShield20160616DescribeEmergencyContactSettingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
