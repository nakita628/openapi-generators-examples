import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteMobileDeviceAccessOverrideRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteMobileDeviceAccessOverride'",
    }),
  ),
  sValidator('json', DeleteMobileDeviceAccessOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
