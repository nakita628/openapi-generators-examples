import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateEmergencyContactSettingsRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616UpdateEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSShield_20160616.UpdateEmergencyContactSettings'),
    }),
  ),
  sValidator('json', UpdateEmergencyContactSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
