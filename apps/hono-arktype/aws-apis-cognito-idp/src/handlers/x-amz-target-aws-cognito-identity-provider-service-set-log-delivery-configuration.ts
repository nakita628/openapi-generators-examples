import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SetLogDeliveryConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration'",
      }),
    ),
    sValidator('json', SetLogDeliveryConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
