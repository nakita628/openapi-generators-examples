import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMobileDeviceAccessEffectRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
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
      'x-amz-target': "'WorkMailService.GetMobileDeviceAccessEffect'",
    }),
  ),
  sValidator('json', GetMobileDeviceAccessEffectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
