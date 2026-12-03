import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CloseTunnelRequestSchema } from '../components'

export const xAmzTargetIoTSecuredTunnelingCloseTunnelHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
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
      'x-amz-target': "'IoTSecuredTunneling.CloseTunnel'",
    }),
  ),
  sValidator('json', CloseTunnelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
