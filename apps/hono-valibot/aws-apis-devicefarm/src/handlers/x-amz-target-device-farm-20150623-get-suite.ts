import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetSuiteRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623GetSuiteHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetSuite',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DeviceFarm_20150623.GetSuite'),
    }),
  ),
  sValidator('json', GetSuiteRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
