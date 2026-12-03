import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartImageBuilderRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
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
      'x-amz-target': "'PhotonAdminProxyService.StartImageBuilder'",
    }),
  ),
  sValidator('json', StartImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
