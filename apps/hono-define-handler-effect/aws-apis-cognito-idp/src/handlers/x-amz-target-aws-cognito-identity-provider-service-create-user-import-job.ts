import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateUserImportJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserImportJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
