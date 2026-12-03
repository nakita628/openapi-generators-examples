import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsHandler } from '../routes'

export const xAmzTargetAwsShield20160616UpdateEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
  postXAmzTargetAWSShield20160616UpdateEmergencyContactSettingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
