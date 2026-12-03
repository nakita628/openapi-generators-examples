import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetInstanceProfileRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623GetInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile',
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
      'x-amz-target': "'DeviceFarm_20150623.GetInstanceProfile'",
    }),
  ),
  sValidator('json', GetInstanceProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
