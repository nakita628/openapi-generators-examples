import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateImagePermissionsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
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
      'x-amz-target': "'PhotonAdminProxyService.UpdateImagePermissions'",
    }),
  ),
  sValidator('json', UpdateImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
