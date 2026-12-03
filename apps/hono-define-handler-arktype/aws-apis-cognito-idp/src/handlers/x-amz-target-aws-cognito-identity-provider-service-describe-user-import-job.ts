import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserImportJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
