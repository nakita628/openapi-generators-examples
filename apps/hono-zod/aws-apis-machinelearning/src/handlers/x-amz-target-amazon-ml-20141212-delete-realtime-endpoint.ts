import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteRealtimeEndpointInputSchema } from '../components'

export const xAmzTargetAmazonMl20141212DeleteRealtimeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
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
      'x-amz-target': z.literal('AmazonML_20141212.DeleteRealtimeEndpoint'),
    }),
  ),
  sValidator('json', DeleteRealtimeEndpointInputSchema),
  (c) => { throw new Error('Not implemented') },
)
