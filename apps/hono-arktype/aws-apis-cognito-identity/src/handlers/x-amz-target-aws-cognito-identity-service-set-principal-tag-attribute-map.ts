import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SetPrincipalTagAttributeMapInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceSetPrincipalTagAttributeMapHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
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
        'x-amz-target': "'AWSCognitoIdentityService.SetPrincipalTagAttributeMap'",
      }),
    ),
    sValidator('json', SetPrincipalTagAttributeMapInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
