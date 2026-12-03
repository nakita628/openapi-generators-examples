import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateUserRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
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
      'x-amz-target': "'PhotonAdminProxyService.CreateUser'",
    }),
  ),
  sValidator('json', CreateUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
