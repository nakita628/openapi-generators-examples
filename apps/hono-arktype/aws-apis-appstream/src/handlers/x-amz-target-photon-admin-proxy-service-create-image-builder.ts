import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateImageBuilderRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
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
      'x-amz-target': "'PhotonAdminProxyService.CreateImageBuilder'",
    }),
  ),
  sValidator('json', CreateImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
