import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetRiskConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
