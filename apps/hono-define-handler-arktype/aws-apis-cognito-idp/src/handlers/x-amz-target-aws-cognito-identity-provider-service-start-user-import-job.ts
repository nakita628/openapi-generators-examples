import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceStartUserImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
  postXAmzTargetAWSCognitoIdentityProviderServiceStartUserImportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
