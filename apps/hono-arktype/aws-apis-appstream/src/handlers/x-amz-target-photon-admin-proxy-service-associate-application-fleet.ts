import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateApplicationFleetRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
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
      'x-amz-target': "'PhotonAdminProxyService.AssociateApplicationFleet'",
    }),
  ),
  sValidator('json', AssociateApplicationFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
