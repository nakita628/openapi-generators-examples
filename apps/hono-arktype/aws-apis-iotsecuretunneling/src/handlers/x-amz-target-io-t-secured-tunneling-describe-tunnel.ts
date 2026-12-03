import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeTunnelRequestSchema } from '../components'

export const xAmzTargetIoTSecuredTunnelingDescribeTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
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
      'x-amz-target': "'IoTSecuredTunneling.DescribeTunnel'",
    }),
  ),
  sValidator('json', DescribeTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
