import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFleetRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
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
      'x-amz-target': "'PhotonAdminProxyService.UpdateFleet'",
    }),
  ),
  sValidator('json', UpdateFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
