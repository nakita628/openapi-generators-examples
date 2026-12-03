import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDirectConnectGatewayRequestSchema } from '../components'

export const xAmzTargetOvertureServiceCreateDirectConnectGatewayHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.CreateDirectConnectGateway',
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
      'x-amz-target': "'OvertureService.CreateDirectConnectGateway'",
    }),
  ),
  sValidator('json', CreateDirectConnectGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
