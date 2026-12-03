import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAppBlockRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateAppBlockHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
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
      'x-amz-target': "'PhotonAdminProxyService.CreateAppBlock'",
    }),
  ),
  sValidator('json', CreateAppBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
