import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListTestsRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623ListTestsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
  sValidator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('DeviceFarm_20150623.ListTests'),
    }),
  ),
  sValidator('json', ListTestsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
