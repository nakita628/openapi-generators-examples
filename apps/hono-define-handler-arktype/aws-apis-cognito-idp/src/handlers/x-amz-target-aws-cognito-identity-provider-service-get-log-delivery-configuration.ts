import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration',
    postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
