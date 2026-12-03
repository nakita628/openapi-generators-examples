import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFleetRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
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
      'x-amz-target': "'PhotonAdminProxyService.CreateFleet'",
    }),
  ),
  sValidator('json', CreateFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
