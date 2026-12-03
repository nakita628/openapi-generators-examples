import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteVpcPeeringConnectionInputSchema } from '../components'

export const xAmzTargetGameLiftDeleteVpcPeeringConnectionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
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
      'x-amz-target': "'GameLift.DeleteVpcPeeringConnection'",
    }),
  ),
  sValidator('json', DeleteVpcPeeringConnectionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
