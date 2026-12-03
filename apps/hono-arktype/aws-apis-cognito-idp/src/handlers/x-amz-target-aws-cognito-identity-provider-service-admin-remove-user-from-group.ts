import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminRemoveUserFromGroupRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup'",
      }),
    ),
    sValidator('json', AdminRemoveUserFromGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
