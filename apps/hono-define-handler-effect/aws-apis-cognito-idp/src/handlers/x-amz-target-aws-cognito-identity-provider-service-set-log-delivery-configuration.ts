import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration',
    postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
