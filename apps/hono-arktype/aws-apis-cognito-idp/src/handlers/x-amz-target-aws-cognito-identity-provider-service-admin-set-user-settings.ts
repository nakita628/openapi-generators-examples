import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdminSetUserSettingsRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminSetUserSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.AdminSetUserSettings'",
      }),
    ),
    sValidator('json', AdminSetUserSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
