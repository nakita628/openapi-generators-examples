import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetIdentityPoolRolesInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceGetIdentityPoolRolesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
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
      'x-amz-target': "'AWSCognitoIdentityService.GetIdentityPoolRoles'",
    }),
  ),
  sValidator('json', GetIdentityPoolRolesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
