import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnableUserRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceEnableUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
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
      'x-amz-target': "'PhotonAdminProxyService.EnableUser'",
    }),
  ),
  sValidator('json', EnableUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
