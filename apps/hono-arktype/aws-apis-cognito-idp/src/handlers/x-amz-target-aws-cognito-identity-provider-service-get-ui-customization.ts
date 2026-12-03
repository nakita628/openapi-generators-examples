import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetUICustomizationRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetUiCustomizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.GetUICustomization'",
    }),
  ),
  sValidator('json', GetUICustomizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
