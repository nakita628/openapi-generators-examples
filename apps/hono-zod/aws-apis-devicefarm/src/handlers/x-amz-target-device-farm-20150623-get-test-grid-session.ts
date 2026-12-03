import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetTestGridSessionRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623GetTestGridSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession',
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
      'x-amz-target': z.literal('DeviceFarm_20150623.GetTestGridSession'),
    }),
  ),
  sValidator('json', GetTestGridSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
