import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RotateTunnelAccessTokenRequestSchema } from '../components'

export const xAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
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
      'x-amz-target': z.literal('IoTSecuredTunneling.RotateTunnelAccessToken'),
    }),
  ),
  sValidator('json', RotateTunnelAccessTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
