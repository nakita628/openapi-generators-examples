import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeRiskConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeRiskConfiguration',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
