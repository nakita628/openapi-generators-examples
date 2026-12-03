import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopFleetRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceStopFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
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
      'x-amz-target': "'PhotonAdminProxyService.StopFleet'",
    }),
  ),
  sValidator('json', StopFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
