import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteRunRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623DeleteRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteRun',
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
      'x-amz-target': "'DeviceFarm_20150623.DeleteRun'",
    }),
  ),
  sValidator('json', DeleteRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
